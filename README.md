# Valor public website

The request, contact, and emergency forms submit to `POST /api/v1/public/website-enquiries`. A successful response includes a reference code, and administrators review submissions under **Communication → Website Enquiries**.

For local development, start the Backend on port 8081 and Gateway on port 8080, then run `npm run dev`. Vite proxies `/api` to the Gateway. To host the website on a different origin, set `VITE_API_BASE_URL` to the Gateway origin when building and include the website origin in the Backend CORS configuration. A same-origin production host must route `/api/**` to the Gateway.

Run `npm run build` before serving the site.

For WhatsApp booking tests, set `VITE_WHATSAPP_BUSINESS_NUMBER` to the Meta test **business sender number** (country code and digits) before building the site. The person testing from WhatsApp is the recipient and must not be used as this setting. Without this setting, the link uses Valor's existing public contact number.

# Content and safety guidance

The Projects page presents a case study holding state until publishable project details are verified. It does not show example client names or counts as facts. The Safety center opens on-page passenger, manager, emergency, and maintenance guidance, with links to the source guidance. Public service status, response time, company history, customer counts, and AMC plan details require approved content before they are shown as claims.
