import { test, expect } from '@playwright/test';

const baseURL = process.env.BASE_URL || 'https://vishn.pages.dev';
const release = process.env.RELEASE_ID || 'local';
const viewports = [1440, 1280, 768, 390, 360];
const pages = [
  { path: '/', name: 'home', marker: 'Intelligence for business operations' },
  { path: '/product', name: 'product', marker: 'Operational work' },
  { path: '/research', name: 'research', marker: 'Questions at the frontier' },
  { path: '/company', name: 'company', marker: 'Vishn exists to research' },
  { path: '/contact', name: 'contact', marker: 'Propose one bounded workflow' },
];

for (const route of pages) {
  for (const width of viewports) {
    test(`${route.name} renders at ${width}px without horizontal overflow`, async ({ page }) => {
      await page.setViewportSize({ width, height: 1000 });
      const url = new URL(route.path, baseURL);
      url.searchParams.set('release', release);
      const response = await page.goto(url.toString(), { waitUntil: 'networkidle' });
      expect(response?.status()).toBe(200);
      await expect(page.locator('main h1').first()).toBeVisible();
      await expect(page.locator('main')).toContainText(route.marker);

      const dimensions = await page.evaluate(() => ({
        viewport: window.innerWidth,
        document: document.documentElement.scrollWidth,
        body: document.body.scrollWidth,
      }));
      expect(dimensions.document, 'document must not overflow horizontally').toBeLessThanOrEqual(width);
      expect(dimensions.body, 'body must not overflow horizontally').toBeLessThanOrEqual(width);

      const logo = page.locator('.brand-image').first();
      await expect(logo).toBeVisible();
      expect(await logo.getAttribute('src')).toBe('/vishn-logo.webp');
      expect(await logo.evaluate((img) => img.complete && img.naturalWidth > 0)).toBe(true);

      await page.screenshot({
        path: `artifacts/${route.name}-${width}.png`,
        fullPage: true,
        animations: 'disabled',
      });

      if (width <= 390) {
        const menuButton = page.getByRole('button', { name: 'Open navigation' });
        await expect(menuButton).toBeVisible();
        await menuButton.click();
        await expect(page.getByRole('navigation', { name: 'Mobile navigation' })).toBeVisible();
        await expect(page.getByRole('navigation', { name: 'Mobile navigation' }).getByRole('link', { name: 'Research', exact: true })).toBeVisible();
        await page.getByRole('button', { name: 'Close navigation' }).click();
        await expect(page.getByRole('navigation', { name: 'Mobile navigation' })).toHaveCount(0);
      }
    });
  }
}
