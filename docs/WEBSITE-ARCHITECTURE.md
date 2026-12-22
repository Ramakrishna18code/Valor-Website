# Website architecture

The site remains a lightweight Vite + React single-page application. `src/App.tsx` owns the small route switch, while `evidencePages.tsx` contains the evidence-led business, regional, application, resource and legal page templates. Static content remains server-delivered through the built HTML and assets; interactive enquiry forms are isolated in `enquiries.tsx`.

The enquiry adapter is disabled unless `VITE_ENABLE_WEBSITE_ENQUIRIES=true`. Production activation still requires backend approval for CORS, authentication expectations, rate limiting and spam controls.

Regional pages intentionally use confirmation-based language. No unverified location is included as an active service claim.

## Theme and responsive architecture

`src/theme.tsx` provides the single persisted theme manager and accessible toggle. `src/theme.css` is the centralized semantic token layer and dark-surface mapping. The default follows the operating system; explicit selection is stored as `valor-theme`. New components should use these tokens instead of hard-coded theme colors.
