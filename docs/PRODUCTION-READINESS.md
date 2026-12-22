# Valor Lift Services — Production Readiness

Status: **Not production-ready.** This audit records implementation evidence and external approval gates. No production integration is enabled.

## Verified

- Branch: `feat/valor-website-rebuild`.
- Static Vite build succeeds with output in `dist/`.
- Canonical production domain is configured as `https://valorliftservices.com`.
- `public/sitemap.xml` and `public/robots.txt` exist.
- Playwright covers 28 routes across four viewport profiles.
- Website enquiry submission is disabled unless `VITE_ENABLE_WEBSITE_ENQUIRIES=true`.
- The candidate enquiry route is `POST /api/v1/public/website-enquiries`.
- Hero assets exist locally as JPEG, WebP and AVIF variants.

## Implemented but not externally approved

- Public service, regional, app and legal page structures.
- Local hero asset loading and responsive format selection.
- Contact and enquiry UI with validation and disabled-submission behavior.
- Security and legal copy explicitly marked as review material.

## Awaiting company confirmation

- Legal entity and approved trading name.
- Registered/operational address.
- Public phone, WhatsApp and email details.
- Commercially available services and inclusions.
- Active service coverage by state, district, city and locality.
- Customer and Technician app capabilities, screenshots and release status.
- Approved company history, credentials, certifications and project evidence.
- Image licensing/asset approval for the Unsplash-derived hero.

## Awaiting backend confirmation

- Public endpoint authentication expectations.
- Exact request schema and validation contract.
- CORS allowlist for the production website origin.
- Rate limiting, abuse controls and spam protection.
- Production error and response behavior.
- Secure hosting of any required backend configuration.

## Awaiting legal review

- Privacy policy, cookie policy, terms, security and data-deletion pages.
- Data retention and deletion wording.
- Website/app data-controller and support contact details.
- Cookie/analytics consent position.

## Deployment gate

Do not deploy or activate public enquiry submission until all open approval categories are closed and the deployment checklist is signed off.
