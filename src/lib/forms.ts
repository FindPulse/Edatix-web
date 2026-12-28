/**
 * Server-side form configuration. Forms switch from "preview" to "live" automatically once
 * private storage or email delivery is connected in Vercel (see docs/LAUNCH.md). Read at build time for static pages.
 */
export const FORMS_LIVE = Boolean(process.env.BLOB_READ_WRITE_TOKEN || process.env.BLOB_STORE_ID || (process.env.RESEND_API_KEY && process.env.INTAKE_TO_EMAIL && process.env.INTAKE_FROM_EMAIL)) || process.env.NODE_ENV === 'development'
export const TURNSTILE_SITE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY ?? ''
export const GA_ID = process.env.NEXT_PUBLIC_GA_ID ?? ''
/** Show the consent banner when GA is configured, or on non-production builds so it can be reviewed. */
export const CONSENT_BANNER = Boolean(GA_ID) || process.env.VERCEL_ENV !== 'production'
