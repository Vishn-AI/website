import { test, expect } from '@playwright/test';

const baseURL = process.env.BASE_URL || 'https://vishn.pages.dev';
const release = process.env.RELEASE_ID || 'local';
const viewports = [1440, 1280, 768, 390, 360];
const pages = [
  { path: '/', name: 'home', marker: 'Researching intelligence. Building systems that work.' },
  { path: '/product', name: 'product', marker: 'Financial operations, checked against evidence.' },
  { path: '/research', name: 'research', marker: 'Research and evaluation.' },
  { path: '/company', name: 'company', marker: 'Independent research and engineering.' },
  { path: '/contact', name: 'contact', marker: 'Discuss research or product evaluation.' },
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
      if (route.path === '/research') {
        await expect(page.locator('.study-records')).toContainText('100.00%');
        await expect(page.locator('.study-records')).toContainText('VISHN-R001');
      }
      if (route.path === '/product') {
        await expect(page.locator('a[href="https://sesha.pages.dev/order-exceptions.html"]')).toBeVisible();
        const merchantWorkflow = page.locator('.workcase-band').filter({ hasText: 'Order exceptions, kept in view.' });
        await expect(merchantWorkflow).toHaveCount(1);
        await expect(merchantWorkflow).toContainText('CSV or JSON export from any system.');
        await expect(merchantWorkflow).toContainText('No vendor-specific connector is required.');
        await expect(merchantWorkflow).toContainText('versioned audit history');
      }

      const dimensions = await page.evaluate(() => ({
        viewport: window.innerWidth,
        document: document.documentElement.scrollWidth,
        body: document.body.scrollWidth,
      }));
      const overflowElements = await page.evaluate(() => Array.from(document.querySelectorAll('body *')).map((el) => {
        const rect = el.getBoundingClientRect();
        const style = getComputedStyle(el);
        return { tag: el.tagName, className: typeof el.className === 'string' ? el.className : '', left: Math.round(rect.left), right: Math.round(rect.right), width: Math.round(rect.width), scrollWidth: el.scrollWidth, clientWidth: el.clientWidth, overflowX: style.overflowX };
      }).filter((el) => el.left < -1 || el.right > window.innerWidth + 1).slice(0, 12));
      expect(dimensions.document, 'document must not overflow horizontally: ' + JSON.stringify(overflowElements)).toBeLessThanOrEqual(width);
      expect(dimensions.body, 'body must not overflow horizontally: ' + JSON.stringify(overflowElements)).toBeLessThanOrEqual(width);

      const logo = page.locator('.brand-image').first();
      await expect(logo).toBeVisible();
      await expect(page.locator('.brand-wordmark').first()).toHaveText('V/SHN');
      await expect.poll(() => page.evaluate(async () => {
        const loaded = await document.fonts.load('27px "Cormorant Garamond Variable"', 'Vishn');
        await document.fonts.ready;
        return loaded.length > 0 && document.fonts.check('27px "Cormorant Garamond Variable"', 'Vishn');
      })).toBe(true);
      const brandBox = await page.locator('.brand-link-centre').boundingBox();
      expect(brandBox).not.toBeNull();
      expect(brandBox.x).toBeGreaterThanOrEqual(0);
      expect(brandBox.x + brandBox.width).toBeLessThanOrEqual(width);
      if (width <= 680) {
        expect(Math.abs((brandBox.x + brandBox.width / 2) - width / 2)).toBeLessThan(2);
      }
      const cornerAlpha = await logo.evaluate((img) => {
        const canvas = document.createElement('canvas');
        canvas.width = canvas.height = 1;
        const context = canvas.getContext('2d');
        context.drawImage(img, 0, 0, 1, 1);
        return context.getImageData(0, 0, 1, 1).data[3];
      });
      expect(cornerAlpha, 'logo background must be transparent').toBe(0);
      expect(await logo.getAttribute('src')).toBe('/vishn-logo.webp');
      expect(await logo.evaluate((img) => img.complete && img.naturalWidth > 0)).toBe(true);

      await page.screenshot({
        path: `artifacts/${route.name}-${width}.png`,
        fullPage: true,
        animations: 'disabled',
      });

      if (width <= 390) {
        const menuButton = page.getByRole('button', { name: 'Menu' });
        await expect(menuButton).toBeVisible();
        await menuButton.click();
        await expect(page.getByRole('navigation', { name: 'Mobile navigation' })).toBeVisible();
        await expect(page.getByRole('navigation', { name: 'Mobile navigation' }).getByRole('link', { name: /Research/ })).toBeVisible();
        await page.getByRole('button', { name: 'Close' }).click();
        await expect(page.getByRole('navigation', { name: 'Mobile navigation' })).toHaveCount(0);
      }
    });
  }
}
