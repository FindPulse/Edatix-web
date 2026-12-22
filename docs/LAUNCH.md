# Launch setup (Vercel)

## 1. Environment variables — Vercel → Project → Settings → Environment Variables

| Variable | Example | Needed for |
|---|---|---|
| `NEXT_PUBLIC_BASE_URL` | `https://edatix.com` | Canonical URLs, sitemap, domain redirect (defaults to edatix.com) |
| `RESEND_API_KEY` | `re_…` | Form delivery (all four forms) |
| `INTAKE_FROM_EMAIL` | `eDatix <hello@edatix.com>` | Sender — the domain must be verified in Resend |
| `INTAKE_TO_EMAIL` | `info@edatix.com` | Who receives requests (comma-separate for several) |
| `RESEND_AUDIENCE_ID` | `aud_…` | Optional: adds newsletter signups to a Resend audience |
| `NEXT_PUBLIC_TURNSTILE_SITE_KEY` | `0x4AAA…` | Recommended: Cloudflare Turnstile bot check (free) |
| `TURNSTILE_SECRET_KEY` | `0x4AAA…` | Server half of Turnstile |
| `NEXT_PUBLIC_GA_ID` | `G-XXXXXXX` | Google Analytics 4 (loads only after cookie consent) |
| `NEXT_PUBLIC_GSC_VERIFICATION` | token | Search Console meta tag |

Forms switch from "preview" to "live" automatically when `RESEND_API_KEY`, `INTAKE_FROM_EMAIL` and
`INTAKE_TO_EMAIL` are all set — the site-wide preview notice and "Preview form" labels disappear. Redeploy after
adding variables (they are read at build time).

Resend setup: create an account at resend.com → Domains → add `edatix.com` → add the DNS records it shows
(SPF/DKIM) → API Keys → create a "Sending access" key.

Turnstile setup: Cloudflare dashboard → Turnstile → Add widget → hostnames `edatix.com`, `www.edatix.com`,
plus your preview domain (e.g. `vercel.app`) for testing → copy site key + secret key.

## 2. Spam protection (built in)

Same-origin check · 16 KB request limit · hidden honeypot field · minimum 2.5 s on the form · 5 requests per
10 min per IP per form (best effort) · strict field validation · plain-text emails (no HTML injection) ·
Cloudflare Turnstile when keys are set.

## 3. Domains

All of `edatix.com`, `www.edatix.com`, `edatix.io`, `www.edatix.io` are on this Vercel project. In production the
app 301s every host except `edatix.com` to the same path on `edatix.com`, keeping the query string, so email
links like `https://www.edatix.io/free-checks/catalog-health-check/?store=…&utm_source=…` land on edatix.com with
the prefill intact. Optional tidy-up: in Vercel → Domains, set `edatix.io` to redirect straight to `edatix.com`
(saves one hop for the bare .io domain).

## 4. Cookie consent + GA4

The banner (Data Lab theme) appears on first visit when `NEXT_PUBLIC_GA_ID` is set (and always on previews for
review). GA4 is not loaded until "Accept analytics". "Cookie settings" in the footer reopens it. Events:
`check_submit`, `contact_submit`, `newsletter_signup`, `chatbot_request`, `chatbot_lookup`, `visualizer_wheel_select`.

## 5. Go live

Merge `nextjs-port` into `master` → Vercel deploys to production.
