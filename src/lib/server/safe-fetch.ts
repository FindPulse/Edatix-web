import http from 'node:http'
import https from 'node:https'
import dns from 'node:dns'
import net from 'node:net'
import zlib from 'node:zlib'

/**
 * Fetch for addresses typed by strangers. Refuses IP literals, odd ports, credentials and any name that resolves to
 * a private or reserved address. The check runs inside the socket's own DNS lookup, so a name can't pass the check
 * and then resolve somewhere else (DNS rebinding). Redirects are followed by hand and re-checked; bodies are capped.
 */
export const USER_AGENT = 'Mozilla/5.0 (compatible; eDatixCheck/1.0; +https://edatix.com/free-checks/)'
export class FetchError extends Error { constructor(public code: 'blocked_address' | 'timeout' | 'network' | 'redirects', message: string = code) { super(message) } }
export type Fetched = { status: number; url: string; headers: http.IncomingHttpHeaders; body: Buffer; text: string; truncated: boolean }

const v4Blocks: [string, number][] = [['0.0.0.0', 8], ['10.0.0.0', 8], ['100.64.0.0', 10], ['127.0.0.0', 8], ['169.254.0.0', 16], ['172.16.0.0', 12], ['192.0.0.0', 24], ['192.0.2.0', 24], ['192.88.99.0', 24], ['192.168.0.0', 16], ['198.18.0.0', 15], ['198.51.100.0', 24], ['203.0.113.0', 24], ['224.0.0.0', 4], ['240.0.0.0', 4]]
const blocked = new net.BlockList()
v4Blocks.forEach(([a, p]) => blocked.addSubnet(a, p, 'ipv4'))
/** IPv6: allow only global unicast (2000::/3), minus tunnels and documentation ranges that can embed private IPv4. */
const v6Global = new net.BlockList(); v6Global.addSubnet('2000::', 3, 'ipv6')
const v6Bad = new net.BlockList(); ([['2001::', 23], ['2001:db8::', 32], ['2002::', 16], ['3fff::', 20]] as [string, number][]).forEach(([a, p]) => v6Bad.addSubnet(a, p, 'ipv6'))
export const isPublicAddress = (address: string) => net.isIPv4(address) ? !blocked.check(address, 'ipv4') : net.isIPv6(address) && v6Global.check(address, 'ipv6') && !v6Bad.check(address, 'ipv6')

const lookup: net.LookupFunction = (hostname, options, callback) => {
  dns.lookup(hostname, { ...options, all: true }, (error, addresses) => {
    if (error) return callback(error, '', 0)
    const list = addresses as dns.LookupAddress[]
    if (!list.length || list.some(a => !isPublicAddress(a.address))) return callback(new FetchError('blocked_address') as unknown as NodeJS.ErrnoException, '', 0)
    if (options.all) (callback as unknown as (e: null, a: dns.LookupAddress[]) => void)(null, list)
    else callback(null, list[0].address, list[0].family)
  })
}
export function checkUrl(raw: string | URL) {
  const url = new URL(raw)
  const host = url.hostname.replace(/^\[|\]$/g, '')
  if (!/^https?:$/.test(url.protocol) || url.username || url.password || (url.port && !['80', '443'].includes(url.port)) || net.isIP(host) || !host.includes('.') || /\.(local|internal|localhost|lan|home|arpa)$/i.test(host)) throw new FetchError('blocked_address')
  return url
}

const agents = { 'http:': new http.Agent({ keepAlive: true, maxSockets: 6 }), 'https:': new https.Agent({ keepAlive: true, maxSockets: 6 }) }
type Options = { timeout?: number; maxBytes?: number; headers?: Record<string, string>; accept?: string; redirects?: number }

function once(url: URL, o: Options): Promise<Fetched> {
  return new Promise((resolve, reject) => {
    const max = o.maxBytes ?? 3_000_000
    const lib = url.protocol === 'https:' ? https : http
    let done = false
    const finish = (fn: () => void) => { if (done) return; done = true; clearTimeout(timer); fn() }
    const req = lib.get(url, { lookup, agent: agents[url.protocol as 'http:' | 'https:'], headers: { 'user-agent': USER_AGENT, accept: o.accept ?? '*/*', 'accept-encoding': 'gzip, deflate, br', 'accept-language': 'en-US,en;q=0.9', ...o.headers } }, res => {
      const encoding = res.headers['content-encoding']
      const stream = encoding === 'gzip' ? res.pipe(zlib.createGunzip()) : encoding === 'br' ? res.pipe(zlib.createBrotliDecompress()) : encoding === 'deflate' ? res.pipe(zlib.createInflate()) : res
      const chunks: Buffer[] = []; let size = 0
      const end = (truncated: boolean) => finish(() => { const body = Buffer.concat(chunks); resolve({ status: res.statusCode ?? 0, url: url.href, headers: res.headers, body, get text() { return body.toString('utf8') }, truncated }) })
      stream.on('data', (c: Buffer) => { size += c.length; chunks.push(c); if (size >= max) { end(true); req.destroy() } })
      stream.on('end', () => end(false))
      stream.on('error', () => finish(() => reject(new FetchError('network'))))
      res.on('error', () => finish(() => reject(new FetchError('network'))))
    })
    const timer = setTimeout(() => { finish(() => reject(new FetchError('timeout'))); req.destroy() }, o.timeout ?? 15_000)
    req.on('error', error => finish(() => reject(error instanceof FetchError ? error : new FetchError('network', error.message))))
  })
}
export async function safeFetch(raw: string | URL, o: Options = {}): Promise<Fetched> {
  let url = checkUrl(raw)
  for (let hop = 0; hop <= (o.redirects ?? 4); hop++) {
    const res = await once(url, o)
    if (![301, 302, 303, 307, 308].includes(res.status) || !res.headers.location) return res
    url = checkUrl(new URL(res.headers.location, url))
  }
  throw new FetchError('redirects')
}
