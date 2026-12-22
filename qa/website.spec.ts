import { test, expect } from '@playwright/test';

const routes = [
  ['/', 'Vertical'], ['/about', 'Keeping people moving safely'], ['/services', 'What we keep moving'], ['/solutions', 'A clear route for every building'],
  ['/contact', 'Let'], ['/request-service', 'Tell us what'], ['/service-areas', 'Service areas'], ['/service-areas/telangana', 'Telangana'], ['/service-areas/andhra-pradesh', 'Andhra Pradesh'], ['/service-areas/hyderabad', 'Hyderabad'],
  ['/apps', 'Two apps'], ['/apps/customer', 'Valor Lift Services'], ['/apps/technician', 'Valor Technician'], ['/resources', 'Useful lift guidance'], ['/resources/lift-stops-working', 'What to do when a lift stops working'], ['/resources/preventive-maintenance-basics', 'Preventive maintenance basics'], ['/resources/questions-before-installation', 'Questions before a new lift installation'],
  ['/privacy-policy', 'Privacy policy'], ['/cookie-policy', 'Cookie policy'], ['/terms', 'Website terms'], ['/security', 'Security'], ['/data-deletion', 'Data deletion'], ['/amc', 'Plan care for your lift'], ['/projects', 'Built for vertical life'], ['/safety', 'Safety is the foundation'], ['/emergency', 'Lift stopped'], ['/privacy', 'Privacy'], ['/cookies', 'Cookie'],
] as const;

for (const [route, heading] of routes) {
  test(`renders ${route}`, async ({ page }) => {
    const errors: string[] = [];
    page.on('pageerror', error => errors.push(error.message));
    page.on('requestfailed', request => { if (request.url().startsWith('http://127.0.0.1:4173')) errors.push(`${request.method()} ${request.url()} ${request.failure()?.errorText || ''}`); });
    await page.goto(route, { waitUntil: 'networkidle' });
    await expect(page.locator('header')).toBeVisible();
    await expect(page.locator('footer')).toBeVisible();
    await expect(page.locator('h1').first()).toContainText(heading);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBeTruthy();
    expect(errors).toEqual([]);
  });
}

test('mobile menu and internal navigation work', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto('/', { waitUntil: 'networkidle' });
  const menu = page.getByRole('button', { name: 'Open menu' });
  await expect(menu).toBeVisible();
  await menu.click();
  await expect(page.getByRole('link', { name: 'Services' }).last()).toBeVisible();
  await page.getByRole('link', { name: 'Services' }).last().click();
  await expect(page).toHaveURL(/\/services$/);
  await expect(page.locator('h1')).toContainText('What we keep moving');
});

test('enquiry stays disabled without approved adapter', async ({ page }) => {
  await page.goto('/request-service', { waitUntil: 'networkidle' });
  await page.getByLabel('Your name').fill('QA Visitor');
  await page.getByLabel('Phone number').fill('9999999999');
  await page.getByLabel('What do you need?').selectOption({ label: 'Maintenance' });
  await page.getByRole('button', { name: /Send request/ }).click();
  await expect(page.getByRole('alert')).toContainText('being configured');
  await expect(page.getByText('Request received.')).toHaveCount(0);
});

test('screenshots of key pages', async ({ page }) => {
  test.setTimeout(120_000);
  for (const route of ['/', '/services', '/solutions', '/service-areas/hyderabad', '/apps/customer', '/apps/technician', '/contact', '/privacy-policy']) {
    await page.goto(route, { waitUntil: 'networkidle' });
    await page.screenshot({ path: `qa-output/screenshots/${route === '/' ? 'home' : route.slice(1).replaceAll('/', '-')}.png`, fullPage: true });
  }
});

test('theme toggle switches and persists', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'light' });
  await page.goto('/', { waitUntil: 'networkidle' });
  await page.evaluate(() => localStorage.removeItem('valor-theme'));
  await page.reload({ waitUntil: 'networkidle' });
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
  const toggle = page.getByRole('button', { name: 'Switch to dark mode' });
  await expect(toggle).toBeVisible();
  await toggle.click();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  await expect(page.locator('html')).toHaveCSS('color-scheme', 'dark');
  await page.reload({ waitUntil: 'networkidle' });
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  await page.goto('/services', { waitUntil: 'networkidle' });
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  await page.getByRole('button', { name: 'Switch to light mode' }).click();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
});

test('dark theme renders every route without overflow', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'dark' });
  await page.goto('/', { waitUntil: 'networkidle' });
  await page.evaluate(() => localStorage.removeItem('valor-theme'));
  await page.reload({ waitUntil: 'networkidle' });
  for (const [route, heading] of routes) {
    await page.goto(route, { waitUntil: 'networkidle' });
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
    await expect(page.locator('h1').first()).toContainText(heading);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBeTruthy();
  }
});
