import { test, expect } from '@playwright/test';

const baseURL = process.env.BASE_URL || 'https://vishn.pages.dev';
const release = process.env.RELEASE_ID || 'local';
const viewports = [1440, 1280, 768, 390, 360];
const pages = [
  { path: '/', name: 'home', marker: 'Understanding intelligence.' },
  { path: '/product', name: 'product', marker: 'Meet VIDH.' },
  { path: '/research', name: 'research', marker: 'Understanding intelligent systems, from their foundations to their effects.' },
  { path: '/company', name: 'company', marker: 'Independent research and engineering.' },
  { path: '/contact', name: 'contact', marker: 'Bring us a recurring operational problem.' },
];

for (const route of pages) {
  for (const width of viewports) {
    test(`${route.name} renders at ${width}px without horizontal overflow`, async ({ page }) => {
      await page.setViewportSize({ width, height: 1000 });
      const url = new URL(route.path, baseURL);
      url.searchParams.set('release', release);
      const response = await page.goto(url.toString(), { waitUntil: 'domcontentloaded' });
      expect(response?.status()).toBe(200);
      await expect(page.locator('main h1').first()).toBeVisible();
      await expect(page.locator('main')).toContainText(route.marker);

      if (route.path === '/research') {
        await expect(page.locator('#methods')).toBeVisible();
        await expect(page.locator('.study-records')).toContainText('EXP-001');
      }
      if (route.path === '/product') {
        const workspace = page.locator('iframe[title="VIDH business operations workspace"]');
        await expect(workspace).toBeVisible();
        await expect(workspace).toHaveAttribute('src', 'https://sesha.pages.dev/');
        await expect(page.locator('.vidh-workspace-bar')).toContainText('VIDH WORKSPACE');
        await expect(page.locator('.vidh-product-note')).toContainText('read-only');
        const app = page.frameLocator('iframe[title="VIDH business operations workspace"]');
        await expect(app.locator('#welcome')).toContainText('Know what is owed.');
        const health = await app.locator('body').evaluate(async () => {
          const response = await fetch('/api/health');
          return { status: response.status, body: await response.json() };
        });
        expect(health.status).toBe(200);
        expect(health.body.ok).toBe(true);
      }

      const dimensions = await page.evaluate(() => ({
        viewport: window.innerWidth,
        document: document.documentElement.scrollWidth,
        body: document.body.scrollWidth,
      }));
      const overflowElements = await page.evaluate(() => Array.from(document.querySelectorAll('body *')).map((el) => {
        const rect = el.getBoundingClientRect();
        return { tag: el.tagName, className: typeof el.className === 'string' ? el.className : '', left: Math.round(rect.left), right: Math.round(rect.right), width: Math.round(rect.width) };
      }).filter((el) => el.left < -1 || el.right > window.innerWidth + 1).slice(0, 12));
      expect(dimensions.document, 'document must not overflow horizontally: ' + JSON.stringify(overflowElements)).toBeLessThanOrEqual(width);
      expect(dimensions.body, 'body must not overflow horizontally: ' + JSON.stringify(overflowElements)).toBeLessThanOrEqual(width);

      const brand = page.locator('.vh-brand');
      await expect(brand).toBeVisible();
      await expect(brand.locator('.vh-brand-word')).toHaveText('VISHN');
      await expect(brand.locator('.vh-brand-mark')).toHaveAttribute('src', '/vishn-logo.webp');
      const brandBox = await brand.boundingBox();
      expect(brandBox.x).toBeLessThan(width * 0.2);
      const navBox = await page.locator('.vh-nav').boundingBox();
      if (width > 680) {
        expect(navBox.x + navBox.width).toBeLessThan(width - 130);
        expect(navBox.x).toBeGreaterThan(brandBox.x + brandBox.width);
      }

      await page.evaluate(() => window.scrollTo(0, 120));
      await expect.poll(() => page.locator('.vh-header').getAttribute('class')).toContain('is-compact');
      await expect(brand.locator('.vh-brand-mark')).toBeVisible();
      await expect(brand.locator('.vh-brand-word')).toBeHidden();

      await expect.poll(() => page.evaluate(async () => {
        await document.fonts.ready;
        return document.fonts.check('700 27px "Inter Variable"', 'Vishn') &&
          document.fonts.check('500 27px "Source Serif 4 Variable"', 'intelligence');
      })).toBe(true);

      await page.evaluate(() => window.scrollTo(0, 0));
      await page.screenshot({
        path: `artifacts/${route.name}-${width}.png`,
        fullPage: true,
        animations: 'disabled',
      });

      if (width <= 390) {
        const menuButton = page.getByRole('button', { name: 'Menu' });
        await expect(menuButton).toBeVisible();
        await menuButton.click();
        const mobileNav = page.getByRole('navigation', { name: 'Mobile navigation' });
        await expect(mobileNav).toBeVisible();
        await expect(mobileNav.getByRole('link', { name: /Research/ })).toBeVisible();
        await expect(mobileNav.getByRole('link', { name: /VIDH/ })).toBeVisible();
        await page.getByRole('button', { name: 'Close' }).click();
        await expect(mobileNav).toHaveCount(0);
      }
    });
  }
}
