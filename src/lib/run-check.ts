'use client'

export type CheckStage = 'finding' | 'products' | 'pages' | 'images' | 'checking'
export type CheckEvent = { type: 'progress'; stage: CheckStage; done?: number; total?: number } | { type: 'done'; id: string } | { type: 'error'; code: string; id?: string }

/** Start a check and read its progress lines until it is done or fails. */
export async function runCheckRequest(payload: object, onProgress: (event: Extract<CheckEvent, { type: 'progress' }>) => void): Promise<Exclude<CheckEvent, { type: 'progress' }>> {
  try {
    const response = await fetch('/api/check/', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(payload) })
    if (!response.ok || !response.body || !response.headers.get('content-type')?.includes('ndjson')) { const data = await response.json().catch(() => ({})) as { code?: string; id?: string }; return { type: 'error', code: data.code ?? 'error', id: data.id } }
    const reader = response.body.pipeThrough(new TextDecoderStream()).getReader(); let buffer = ''
    for (;;) {
      const { done, value } = await reader.read(); if (done) break
      buffer += value; const lines = buffer.split('\n'); buffer = lines.pop()!
      for (const line of lines.filter(Boolean)) { const event = JSON.parse(line) as CheckEvent; if (event.type === 'progress') onProgress(event); else return event }
    }
  } catch { /* connection dropped: reported below */ }
  return { type: 'error', code: 'connection' }
}
export const checkErrors: Record<string, string> = {
  unreachable: 'We couldn’t open this store. Check the address and try again.',
  blocked: 'This store’s security system stops automated visits, so we could not read its pages.',
  login: 'This store asks visitors to log in before they can see its products, so we could not read them.',
  robots: 'This store’s robots.txt asks tools not to read its products.',
  unsupported: 'We opened this website, but found no products we could read. Check that this is the address of an online store.',
  empty: 'We found the store, but no public products.',
  csv_columns: 'We couldn’t find the title and SKU columns in this CSV. Use your platform’s product export.',
  csv_private: 'This file looks like it holds customer or order data. Please upload a product export only.',
  csv_empty: 'This CSV has no products in it.', csv_size: 'This CSV is over 4 MB. Upload a smaller export, or book a walkthrough for the full catalog.',
  used: 'This store has already had its free check.', running: 'A check of this store is already running. Please wait a few minutes.', busy: 'Several checks are running right now. Please try again in a few minutes.',
  invalid: 'Please check the store address and email, then try again.', rate_limited: 'Too many requests from this connection. Please wait a few minutes and try again.',
  verification: 'We couldn’t verify the request. Please refresh the page and try again.', connection: 'The connection dropped before the check finished. If the check completes, our team will have your request.', error: 'Something went wrong and the check didn’t finish. Our team has your request.',
}
/** The store could not be read, but a product export or a person still can help. */
export const needsAnotherWay = (code: string) => ['blocked', 'login', 'robots', 'unsupported', 'empty'].includes(code)
