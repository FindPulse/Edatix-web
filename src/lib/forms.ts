/**
 * Server-side form configuration. Forms switch from "preview" to "live" automatically once the
 * delivery env vars are set in Vercel (see docs/LAUNCH.md). Read at build time for static pages.
 */
export const FORMS_LIVE = Boolean(process.env.RESEND_API_KEY && process.env.INTAKE_TO_EMAIL && process.env.INTAKE_FROM_EMAIL)
export const TURNSTILE_SITE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY ?? ''
export const GA_ID = process.env.NEXT_PUBLIC_GA_ID ?? ''
/** Show the consent banner when GA is configured, or on non-production builds so it can be reviewed. */
export const CONSENT_BANNER = Boolean(GA_ID) || process.env.VERCEL_ENV !== 'production'
