# Browser QA

Install dependencies with `npm install`, install Chromium with `npx playwright install chromium`, build with `npm run build`, then run `npx playwright test`.

The suite starts `vite preview` against the built `dist` output. It covers all implemented routes, four viewport projects (375, 390, 768 and 1440 widths), console/page errors, failed local requests, header/footer rendering, headings, horizontal overflow, mobile navigation, disabled enquiry behavior and key-page screenshots.

Screenshots and JSON reports are written to `qa-output/`, which is intentionally outside `public/` and should remain local QA output.

Theme QA should run the route suite with both `data-theme="light"` and `data-theme="dark"` at mobile and desktop sizes. The enquiry adapter remains disabled during browser testing.
