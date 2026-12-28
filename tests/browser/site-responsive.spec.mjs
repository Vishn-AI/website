import { test, expect } from '@playwright/test';

const baseURL = process.env.BASE_URL || 'https://vishn.pages.dev';
const release = process.env.RELEASE_ID || 'local';
const viewports = [1440, 1280, 768, 390, 360];
const pages = [
  { path: '/', name: 'home', marker: 'Building systems that can' },
  { path: '/product', name: 'product', marker: 'An evidence-led workspace for business operations.' },
  { path: '/research', name: 'research', marker: 'When does a decision stop being safe to execute?' },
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
        await expect(page.locator('#focal-study')).toBeVisible();
        await expect(page.locator('#focal-study')).toContainText('Decision validity under changing conditions.');
        await expect(page.locator('.study-records')).toContainText('EXP-001');
      }
      if (route.path === '/product') {
        const workspace = page.locator('iframe[title="VIDH business operations workspace"]');
        await expect(workspace).toBeVisible();
        await expect(workspace).toHaveAttribute('src', 'https://vidh.pages.dev/');
        await expect(page.locator('.vidh-workspace-bar')).toContainText('VIDH WORKSPACE');
        await expect(page.locator('.vidh-product-note')).toContainText('not approved for confidential business information');
        const app = page.frameLocator('iframe[title="VIDH business operations workspace"]');
        await expect(app.locator('#welcome')).toContainText('Good work begins with clear evidence.');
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
      await expect(brand.locator('.vh-brand-word')).toHaveText('V/SHN');
      await expect(brand.locator('.vh-brand-logo')).toHaveAttribute('src', '/vishn-mark.svg');
      const brandBox = await brand.boundingBox();
      expect(Math.abs(brandBox.x + brandBox.width / 2 - width / 2)).toBeLessThan(3);

      if (width > 680) {
        const leftNav = await page.locator('.vh-nav-left').boundingBox();
        const rightNav = await page.locator('.vh-nav-right').boundingBox();
        expect(leftNav.x + leftNav.width).toBeLessThan(brandBox.x - 18);
        expect(rightNav.x).toBeGreaterThan(brandBox.x + brandBox.width + 18);
        await expect(page.locator('.vh-nav-left')).toContainText('Research');
        await expect(page.locator('.vh-nav-left')).toContainText('Policy');
        await expect(page.locator('.vh-nav-right')).toContainText('Company');
        await expect(page.locator('.vh-nav-right')).toContainText('Systems');
      }

      await page.evaluate(() => window.scrollTo(0, 120));
      await expect.poll(() => page.locator('.vh-header').getAttribute('class')).toContain('is-compact');
      await expect(brand.locator('.vh-brand-logo')).toBeVisible();
      await expect.poll(() => brand.locator('.vh-brand-word').evaluate(el => getComputedStyle(el).opacity)).toBe('0');

      await expect.poll(() => page.evaluate(async () => {
        await document.fonts.ready;
        return document.fonts.check('800 23px "Cormorant Garamond Variable"', 'VISHN AI') &&
          document.fonts.check('700 27px "Inter Variable"', 'Vishn') &&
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
        await expect(mobileNav.getByRole('link', { name: /Explore systems/ })).toBeVisible();
        await page.getByRole('button', { name: 'Close' }).click();
        await expect(mobileNav).toHaveCount(0);
      }
    });
  }
}
