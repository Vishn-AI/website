import { test, expect } from '@playwright/test';

const baseURL = process.env.BASE_URL || 'https://vishn.pages.dev';
const release = process.env.RELEASE_ID || 'local';
const viewports = [1440, 1280, 768, 390, 360];
const pages = [
  { path: '/', name: 'home', marker: 'Intelligence is more than' },
  { path: '/product', name: 'product', marker: 'Sesha.' },
  { path: '/research', name: 'research', marker: 'Questions.' },
  { path: '/company', name: 'company', marker: 'Vishn is an independent AI research and engineering effort.' },
  { path: '/contact', name: 'contact', marker: 'Start with a' },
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
      expect(await logo.evaluate((img) => getComputedStyle(img).mixBlendMode)).toBe('multiply');
      const wordmark = page.locator('.brand-link');
      const brandBox = await wordmark.boundingBox();
      expect(brandBox).not.toBeNull();
      expect(Math.abs((brandBox.x + brandBox.width / 2) - width / 2)).toBeLessThan(2);
      expect(await wordmark.locator('.brand-wordmark').evaluate((node) => getComputedStyle(node).fontFamily)).toContain('Cormorant Garamond');
      if (route.path === '/') {
        const artwork = page.locator('.artwork-figure img');
        await artwork.scrollIntoViewIfNeeded();
        await expect.poll(() => artwork.evaluate((img) => img.complete && img.naturalWidth > 0)).toBe(true);
      }
      if (route.path === '/research') {
        const archive = page.locator('.archive-grid img');
        await expect(archive).toHaveCount(2);
        for (const image of await archive.all()) {
          await image.scrollIntoViewIfNeeded();
          await expect.poll(() => image.evaluate((img) => img.complete && img.naturalWidth > 0)).toBe(true);
        }
      }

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
