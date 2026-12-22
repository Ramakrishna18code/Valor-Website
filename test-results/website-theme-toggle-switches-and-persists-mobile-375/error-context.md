# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: website.spec.ts >> theme toggle switches and persists
- Location: qa\website.spec.ts:54:1

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: locator.click: Test timeout of 30000ms exceeded.
Call log:
  - waiting for getByRole('button', { name: 'Switch to dark mode' })
    - locator resolved to <button type="button" class="theme-toggle" title="Switch to dark mode" aria-label="Switch to dark mode">…</button>
  - attempting click action
    2 × waiting for element to be visible, enabled and stable
      - element is visible, enabled and stable
      - scrolling into view if needed
      - done scrolling
      - <header>…</header> intercepts pointer events
    - retrying click action
    - waiting 20ms
    - waiting for element to be visible, enabled and stable
    - element is visible, enabled and stable
    - scrolling into view if needed
    - done scrolling
    - <header>…</header> intercepts pointer events
  2 × retrying click action
      - waiting 100ms
      - waiting for element to be visible, enabled and stable
      - element is visible, enabled and stable
      - scrolling into view if needed
      - done scrolling
      - <a href="tel:+917799883994">+91 77998 83994</a> from <div class="topline">…</div> subtree intercepts pointer events
  9 × retrying click action
      - waiting 500ms
      - waiting for element to be visible, enabled and stable
      - element is visible, enabled and stable
      - scrolling into view if needed
      - done scrolling
      - <header>…</header> intercepts pointer events
    - retrying click action
      - waiting 500ms
      - waiting for element to be visible, enabled and stable
      - element is visible, enabled and stable
      - scrolling into view if needed
      - done scrolling
      - <header>…</header> intercepts pointer events
    - retrying click action
      - waiting 500ms
      - waiting for element to be visible, enabled and stable
      - element is visible, enabled and stable
      - scrolling into view if needed
      - done scrolling
      - <a href="tel:+917799883994">+91 77998 83994</a> from <div class="topline">…</div> subtree intercepts pointer events
    - retrying click action
      - waiting 500ms
      - waiting for element to be visible, enabled and stable
      - element is visible, enabled and stable
      - scrolling into view if needed
      - done scrolling
      - <a href="tel:+917799883994">+91 77998 83994</a> from <div class="topline">…</div> subtree intercepts pointer events
  2 × retrying click action
      - waiting 500ms
      - waiting for element to be visible, enabled and stable
      - element is visible, enabled and stable
      - scrolling into view if needed
      - done scrolling
      - <header>…</header> intercepts pointer events
  - retrying click action
    - waiting 500ms
    - waiting for element to be visible, enabled and stable
    - element is visible, enabled and stable
    - scrolling into view if needed
    - done scrolling
    - <a href="tel:+917799883994">+91 77998 83994</a> from <div class="topline">…</div> subtree intercepts pointer events
  - retrying click action
    - waiting 500ms
    - waiting for element to be visible, enabled and stable
    - element is visible, enabled and stable
    - scrolling into view if needed
    - done scrolling

```

# Page snapshot

```yaml
- generic [ref=f1e2]:
  - button "Switch to dark mode" [ref=f1e3] [cursor=pointer]:
    - generic [ref=f1e6]: Dark
  - generic [ref=f1e7]:
    - generic [ref=f1e8]: Lift service enquiries
    - link "+91 77998 83994" [ref=f1e10] [cursor=pointer]:
      - /url: tel:+917799883994
  - banner [ref=f1e11]:
    - link "V VALOR LIFT SERVICE & MAINTENANCE" [ref=f1e12] [cursor=pointer]:
      - /url: ""
      - generic [ref=f1e13]: V
      - strong [ref=f1e14]:
        - text: VALOR
        - generic [ref=f1e15]: LIFT SERVICE & MAINTENANCE
    - button "Open menu" [ref=f1e16] [cursor=pointer]
  - main [ref=f1e18]:
    - generic [ref=f1e19]:
      - generic [ref=f1e22]:
        - generic [ref=f1e23]: VALOR LIFT · LIFT SERVICE & MAINTENANCE
        - heading [level=1] [ref=f1e24]:
          - text: Vertical
          - emphasis [ref=f1e25]: precision.
        - paragraph [ref=f1e26]: Keeping people moving safely through smarter maintenance, responsive service and dependable engineering.
        - generic [ref=f1e27]:
          - button "Request service" [ref=f1e28] [cursor=pointer]
          - button "Emergency help" [ref=f1e31] [cursor=pointer]
      - generic [ref=f1e34]:
        - generic [ref=f1e35]: "06"
        - generic [ref=f1e36]: "05"
        - generic [ref=f1e37]: "04"
        - generic [ref=f1e38]: "03"
        - generic [ref=f1e39]: "02"
        - generic [ref=f1e40]: "01"
        - strong [ref=f1e41]: G
    - generic [ref=f1e42]:
      - generic [ref=f1e43]:
        - text: SERVICE & MAINTENANCE
        - heading [level=2] [ref=f1e44]:
          - text: One direction.
          - emphasis [ref=f1e45]: Up.
      - paragraph [ref=f1e46]: Practical lift care, repair and modernization for buildings in Hyderabad.
    - generic [ref=f1e47]:
      - generic [ref=f1e48]:
        - generic [ref=f1e49]:
          - text: WHAT WE KEEP MOVING
          - heading [level=2] [ref=f1e50]:
            - text: Every floor.
            - emphasis [ref=f1e51]: Every day.
        - button "View all services" [ref=f1e52] [cursor=pointer]
      - generic [ref=f1e55]:
        - link "01 Maintenance Preventive care designed around uptime." [ref=f1e56]:
          - generic [ref=f1e57]: "01"
          - generic [ref=f1e58]:
            - heading "Maintenance" [level=3] [ref=f1e59]
            - paragraph [ref=f1e60]: Preventive care designed around uptime.
        - link "02 Repair Rapid response when a lift stops." [ref=f1e63]:
          - generic [ref=f1e64]: "02"
          - generic [ref=f1e65]:
            - heading "Repair" [level=3] [ref=f1e66]
            - paragraph [ref=f1e67]: Rapid response when a lift stops.
        - link "03 Modernization Future-ready upgrades for ageing systems." [ref=f1e70]:
          - generic [ref=f1e71]: "03"
          - generic [ref=f1e72]:
            - heading "Modernization" [level=3] [ref=f1e73]
            - paragraph [ref=f1e74]: Future-ready upgrades for ageing systems.
        - link "04 Safety Inspection, testing and compliance." [ref=f1e77]:
          - generic [ref=f1e78]: "04"
          - generic [ref=f1e79]:
            - heading "Safety" [level=3] [ref=f1e80]
            - paragraph [ref=f1e81]: Inspection, testing and compliance.
        - link "05 Installation Planning through commissioning." [ref=f1e84]:
          - generic [ref=f1e85]: "05"
          - generic [ref=f1e86]:
            - heading "Installation" [level=3] [ref=f1e87]
            - paragraph [ref=f1e88]: Planning through commissioning.
        - link "06 Spare Parts Reliable components, properly fitted." [ref=f1e91]:
          - generic [ref=f1e92]: "06"
          - generic [ref=f1e93]:
            - heading "Spare Parts" [level=3] [ref=f1e94]
            - paragraph [ref=f1e95]: Reliable components, properly fitted.
    - generic [ref=f1e98]:
      - generic [ref=f1e99]:
        - generic [ref=f1e100]: V
        - generic [ref=f1e103]: DOOR SAFETY SENSOR
        - generic [ref=f1e104]: LIFT CONTROLS
        - generic [ref=f1e105]: SAFETY EQUIPMENT
      - generic [ref=f1e106]:
        - text: THE SAFETY CENTER
        - heading "Safety is not a feature." [level=2] [ref=f1e107]: Safety is nota feature.
        - heading "It is the foundation." [level=3] [ref=f1e108]
        - paragraph [ref=f1e109]: Passenger safety guides how lift issues should be reported and reviewed.
        - button "Explore safety center" [ref=f1e110] [cursor=pointer]
    - generic [ref=f1e114]:
      - text: EFFICIENT ENGINEERING
      - heading [level=2] [ref=f1e115]:
        - text: Engineering that
        - emphasis [ref=f1e116]: respects the future.
      - paragraph [ref=f1e117]: Discuss modernization options suited to your lift and building.
      - button "Our approach" [ref=f1e118] [cursor=pointer]
    - generic [ref=f1e121]:
      - generic [ref=f1e122]:
        - text: EMERGENCY HELP
        - heading "Lift stopped?" [level=2] [ref=f1e123]
        - paragraph [ref=f1e124]: If passengers are trapped, call Valor and local emergency services immediately. Do not force the doors open.
      - generic [ref=f1e125]:
        - link "Call Valor" [ref=f1e126] [cursor=pointer]:
          - /url: tel:+917799883994
        - button "Emergency guidance" [ref=f1e129] [cursor=pointer]
    - generic [ref=f1e132]:
      - text: HOW WE WORK
      - generic [ref=f1e133]:
        - generic [ref=f1e134]:
          - generic [ref=f1e135]: Service
          - text: Maintenance and repair support
        - generic [ref=f1e136]:
          - generic [ref=f1e137]: Safety
          - text: Careful issue review
        - generic [ref=f1e138]:
          - generic [ref=f1e139]: Clarity
          - text: Clear communication
        - generic [ref=f1e140]:
          - generic [ref=f1e141]: Planning
          - text: Practical next steps
  - contentinfo [ref=f1e142]:
    - generic [ref=f1e143]:
      - link "V VALOR LIFT SERVICE & MAINTENANCE" [ref=f1e144] [cursor=pointer]:
        - /url: ""
        - generic [ref=f1e145]: V
        - strong [ref=f1e146]:
          - text: VALOR
          - generic [ref=f1e147]: LIFT SERVICE & MAINTENANCE
      - heading [level=2] [ref=f1e148]:
        - text: Keeping people
        - emphasis [ref=f1e149]: moving safely.
      - paragraph [ref=f1e150]: Engineering trust through dependable lift installation, maintenance and safety service.
      - link "Lift service enquiries" [ref=f1e151] [cursor=pointer]:
        - /url: tel:+917799883994
    - generic [ref=f1e154]:
      - generic [ref=f1e155]: Services
      - link "Installation" [ref=f1e156] [cursor=pointer]:
        - /url: services
      - link "AMC maintenance" [ref=f1e157] [cursor=pointer]:
        - /url: services
      - link "Repairs and breakdown support" [ref=f1e158] [cursor=pointer]:
        - /url: services
      - link "Modernization" [ref=f1e159] [cursor=pointer]:
        - /url: services
      - link "Lift safety inspection" [ref=f1e160] [cursor=pointer]:
        - /url: safety
      - link "Spare parts" [ref=f1e161] [cursor=pointer]:
        - /url: services
    - generic [ref=f1e162]:
      - generic [ref=f1e163]: Company
      - link "About Valor" [ref=f1e164] [cursor=pointer]:
        - /url: about
      - link "Projects" [ref=f1e165] [cursor=pointer]:
        - /url: projects
      - link "Safety center" [ref=f1e166] [cursor=pointer]:
        - /url: safety
      - link "Contact us" [ref=f1e167] [cursor=pointer]:
        - /url: contact
      - link "Request service" [ref=f1e168] [cursor=pointer]:
        - /url: request-service
    - generic [ref=f1e169]:
      - generic [ref=f1e170]: Talk to us
      - link "+91 77998 83994" [ref=f1e171] [cursor=pointer]:
        - /url: tel:+917799883994
      - link "WhatsApp Valor" [ref=f1e174] [cursor=pointer]:
        - /url: https://wa.me/917799883994?text=Hello%20Valor%20Lift%2C%20I%20need%20service%20support.
      - link "services@valorliftservices.com" [ref=f1e177] [cursor=pointer]:
        - /url: mailto:services@valorliftservices.com
      - paragraph [ref=f1e178]: Contact us to confirm coverage and office hours
    - generic [ref=f1e179]:
      - generic [ref=f1e180]: © 2026 Valor Lift Service & Maintenance
      - generic [ref=f1e181]: Engineering trust. Moving people safely.
      - generic [ref=f1e182]:
        - link "Privacy" [ref=f1e183] [cursor=pointer]:
          - /url: privacy
        - text: ·
        - link "Cookies" [ref=f1e184] [cursor=pointer]:
          - /url: cookies
        - text: ·
        - link "Terms" [ref=f1e185] [cursor=pointer]:
          - /url: terms
  - generic [ref=f1e186]:
    - link "Home" [ref=f1e187] [cursor=pointer]:
      - /url: ""
    - link "Services" [ref=f1e191] [cursor=pointer]:
      - /url: services
    - link "Request" [ref=f1e194] [cursor=pointer]:
      - /url: request-service
    - link "WhatsApp" [ref=f1e198] [cursor=pointer]:
      - /url: https://wa.me/917799883994?text=Hello%20Valor%20Lift%2C%20I%20need%20service%20support.
    - link "Call" [ref=f1e201] [cursor=pointer]:
      - /url: tel:+917799883994
```

# Test source

```ts
  1  | import { test, expect } from '@playwright/test';
  2  | 
  3  | const routes = [
  4  |   ['/', 'Vertical'], ['/about', 'Keeping people moving safely'], ['/services', 'What we keep moving'], ['/solutions', 'A clear route for every building'],
  5  |   ['/contact', 'Let'], ['/request-service', 'Tell us what'], ['/service-areas', 'Service areas'], ['/service-areas/telangana', 'Telangana'], ['/service-areas/andhra-pradesh', 'Andhra Pradesh'], ['/service-areas/hyderabad', 'Hyderabad'],
  6  |   ['/apps', 'Two apps'], ['/apps/customer', 'Valor Lift Services'], ['/apps/technician', 'Valor Technician'], ['/resources', 'Useful lift guidance'], ['/resources/lift-stops-working', 'What to do when a lift stops working'], ['/resources/preventive-maintenance-basics', 'Preventive maintenance basics'], ['/resources/questions-before-installation', 'Questions before a new lift installation'],
  7  |   ['/privacy-policy', 'Privacy policy'], ['/cookie-policy', 'Cookie policy'], ['/terms', 'Website terms'], ['/security', 'Security'], ['/data-deletion', 'Data deletion'], ['/amc', 'Plan care for your lift'], ['/projects', 'Built for vertical life'], ['/safety', 'Safety is the foundation'], ['/emergency', 'Lift stopped'], ['/privacy', 'Privacy'], ['/cookies', 'Cookie'],
  8  | ] as const;
  9  | 
  10 | for (const [route, heading] of routes) {
  11 |   test(`renders ${route}`, async ({ page }) => {
  12 |     const errors: string[] = [];
  13 |     page.on('pageerror', error => errors.push(error.message));
  14 |     page.on('requestfailed', request => { if (request.url().startsWith('http://127.0.0.1:4173')) errors.push(`${request.method()} ${request.url()} ${request.failure()?.errorText || ''}`); });
  15 |     await page.goto(route, { waitUntil: 'networkidle' });
  16 |     await expect(page.locator('header')).toBeVisible();
  17 |     await expect(page.locator('footer')).toBeVisible();
  18 |     await expect(page.locator('h1').first()).toContainText(heading);
  19 |     expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBeTruthy();
  20 |     expect(errors).toEqual([]);
  21 |   });
  22 | }
  23 | 
  24 | test('mobile menu and internal navigation work', async ({ page }) => {
  25 |   await page.setViewportSize({ width: 375, height: 812 });
  26 |   await page.goto('/', { waitUntil: 'networkidle' });
  27 |   const menu = page.getByRole('button', { name: 'Open menu' });
  28 |   await expect(menu).toBeVisible();
  29 |   await menu.click();
  30 |   await expect(page.getByRole('link', { name: 'Services' }).last()).toBeVisible();
  31 |   await page.getByRole('link', { name: 'Services' }).last().click();
  32 |   await expect(page).toHaveURL(/\/services$/);
  33 |   await expect(page.locator('h1')).toContainText('What we keep moving');
  34 | });
  35 | 
  36 | test('enquiry stays disabled without approved adapter', async ({ page }) => {
  37 |   await page.goto('/request-service', { waitUntil: 'networkidle' });
  38 |   await page.getByLabel('Your name').fill('QA Visitor');
  39 |   await page.getByLabel('Phone number').fill('9999999999');
  40 |   await page.getByLabel('What do you need?').selectOption({ label: 'Maintenance' });
  41 |   await page.getByRole('button', { name: /Send request/ }).click();
  42 |   await expect(page.getByRole('alert')).toContainText('being configured');
  43 |   await expect(page.getByText('Request received.')).toHaveCount(0);
  44 | });
  45 | 
  46 | test('screenshots of key pages', async ({ page }) => {
  47 |   test.setTimeout(120_000);
  48 |   for (const route of ['/', '/services', '/solutions', '/service-areas/hyderabad', '/apps/customer', '/apps/technician', '/contact', '/privacy-policy']) {
  49 |     await page.goto(route, { waitUntil: 'networkidle' });
  50 |     await page.screenshot({ path: `qa-output/screenshots/${route === '/' ? 'home' : route.slice(1).replaceAll('/', '-')}.png`, fullPage: true });
  51 |   }
  52 | });
  53 | 
  54 | test('theme toggle switches and persists', async ({ page }) => {
  55 |   await page.emulateMedia({ colorScheme: 'light' });
  56 |   await page.goto('/', { waitUntil: 'networkidle' });
  57 |   await page.evaluate(() => localStorage.removeItem('valor-theme'));
  58 |   await page.reload({ waitUntil: 'networkidle' });
  59 |   await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
  60 |   const toggle = page.getByRole('button', { name: 'Switch to dark mode' });
  61 |   await expect(toggle).toBeVisible();
> 62 |   await toggle.click();
     |                ^ Error: locator.click: Test timeout of 30000ms exceeded.
  63 |   await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  64 |   await expect(page.locator('html')).toHaveCSS('color-scheme', 'dark');
  65 |   await page.reload({ waitUntil: 'networkidle' });
  66 |   await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  67 |   await page.goto('/services', { waitUntil: 'networkidle' });
  68 |   await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  69 |   await page.getByRole('button', { name: 'Switch to light mode' }).click();
  70 |   await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
  71 | });
  72 | 
  73 | test('dark theme renders every route without overflow', async ({ page }) => {
  74 |   await page.emulateMedia({ colorScheme: 'dark' });
  75 |   await page.goto('/', { waitUntil: 'networkidle' });
  76 |   await page.evaluate(() => localStorage.removeItem('valor-theme'));
  77 |   await page.reload({ waitUntil: 'networkidle' });
  78 |   for (const [route, heading] of routes) {
  79 |     await page.goto(route, { waitUntil: 'networkidle' });
  80 |     await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  81 |     await expect(page.locator('h1').first()).toContainText(heading);
  82 |     expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBeTruthy();
  83 |   }
  84 | });
  85 | 
```