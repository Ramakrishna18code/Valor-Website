# Deployment Runbook

Status: **Preparation only. No deployment performed.**

## Build

```text
npx tsc --noEmit
npm run build
```

Deploy the generated `dist/` directory using the hosting platform approved by Valor. The current repository does not identify a confirmed hosting provider or deployment credentials.

## Required configuration

- `VITE_ENABLE_WEBSITE_ENQUIRIES`: leave unset or not equal to `true` until backend approval.
- `VITE_API_BASE_URL`: required only after the backend team approves the public enquiry integration.
- `VITE_WHATSAPP_BUSINESS_NUMBER`: optional; verify the number before production use.

Do not place secrets in Vite-exposed variables.

## Hosting requirements

- Serve the SPA entry point for client-side routes, including the legacy `/privacy` and `/cookies` aliases.
- Enforce HTTPS.
- Select one canonical www/non-www host and redirect the other.
- Serve `/sitemap.xml` and `/robots.txt` at the production domain.
- Preserve static asset caching and compression.
- Add security headers at the hosting/CDN layer: CSP compatible with approved external resources, HSTS after HTTPS verification, Referrer-Policy, Permissions-Policy, X-Content-Type-Options and framing restrictions.
- Confirm custom 404 behavior and deep-link refresh behavior.

## Backend activation gate

Before setting `VITE_ENABLE_WEBSITE_ENQUIRIES=true`, obtain written confirmation of the endpoint contract, CORS, rate limiting, spam controls, authentication expectations, monitoring and failure handling. Test only against an approved non-production environment first.

## Search and analytics

- Add Google Search Console and Bing Webmaster verification only with approved account access.
- Submit the production sitemap after deployment.
- Do not add GA4/GTM or optional tracking until company/legal approval and consent behavior are defined.

## Rollback

Keep the previous approved deployment available. Roll back at the hosting platform if routing, security headers, enquiry behavior or critical rendering fails. No rollback procedure has been executed in this repository.
