'use client'

export type IntakeKind = 'check' | 'contact' | 'newsletter' | 'chatbot'
export type IntakeResult = { ok: true } | { ok: false; code: 'not_configured' | 'invalid' | 'rate_limited' | 'verification' | 'error'; message: string }

const messages: Record<string, string> = {
  invalid: 'Please check the highlighted details and try again.',
  rate_limited: 'Too many requests from this connection. Please wait a few minutes and try again.',
  verification: 'We couldn’t verify the request. Please refresh the page and try again.',
  error: 'Something went wrong and your request wasn’t sent. Please try again or email info@edatix.com.',
}

/** Post a form to /api/intake. `startedAt` is when the form was first shown (bot timing check). */
export async function submitIntake(kind: IntakeKind, form: HTMLFormElement, startedAt: number, turnstileToken = ''): Promise<IntakeResult> {
  const fields = Object.fromEntries(Array.from(new FormData(form).entries()).filter(([, value]) => typeof value === 'string')) as Record<string, string>
  try {
    const response = await fetch('/api/intake/', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ kind, fields, startedAt, turnstileToken }) })
    const data = await response.json().catch(() => ({})) as { ok?: boolean; code?: string }
    if (response.ok && data.ok) return { ok: true }
    const code = (data.code ?? 'error') as Exclude<IntakeResult, { ok: true }>['code']
    return { ok: false, code, message: messages[code] ?? messages.error }
  } catch {
    return { ok: false, code: 'error', message: messages.error }
  }
}
