import 'server-only'
import { del, get, list, put } from '@vercel/blob'

/** Private file storage for reports and form requests (Vercel Blob). Nothing here has a public address. */
export const STORAGE_READY = Boolean(process.env.BLOB_READ_WRITE_TOKEN || process.env.BLOB_STORE_ID)
const dev = process.env.NODE_ENV === 'development' && !STORAGE_READY
/** Previews keep their test data apart from the live site's. */
const root = process.env.VERCEL_ENV === 'preview' ? 'preview/' : ''
const local = async (path: string) => { const { join } = await import('node:path'); return join(process.cwd(), '.data', path) }

export async function saveJson(path: string, data: unknown) {
  if (dev) { const fs = await import('node:fs/promises'); const file = await local(path); await fs.mkdir(file.slice(0, file.lastIndexOf('/')), { recursive: true }); await fs.writeFile(file, JSON.stringify(data)); return }
  await put(root + path, JSON.stringify(data), { access: 'private', allowOverwrite: true, addRandomSuffix: false, contentType: 'application/json' })
}
export async function readJson<T>(path: string): Promise<T | undefined> {
  if (dev) { const fs = await import('node:fs/promises'); return fs.readFile(await local(path), 'utf8').then(t => JSON.parse(t) as T, () => undefined) }
  if (!STORAGE_READY) return undefined
  const file = await get(root + path, { access: 'private', useCache: false })
  return file && file.statusCode === 200 ? await new Response(file.stream).json() as T : undefined
}
/** Reports are deleted after this many days, a few at a time whenever a new check runs. */
export const REPORT_DAYS = 90
export async function deleteOldReports() {
  if (!STORAGE_READY) return
  const limit = Date.now() - REPORT_DAYS * 864e5
  for (const prefix of ['reports/', 'stores/']) { const { blobs } = await list({ prefix: root + prefix, limit: 200 }); const old = blobs.filter(b => b.uploadedAt.getTime() < limit).map(b => b.url); if (old.length) await del(old) }
}
