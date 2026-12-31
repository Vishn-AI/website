import {test,expect} from '@playwright/test';
const baseURL=process.env.BASE_URL||'https://vishn.pages.dev';
test('Systems page presents the current foundation status without a fake product embed',async({page})=>{
 await page.goto(new URL('/product',baseURL).toString(),{waitUntil:'domcontentloaded'});
 await expect(page).toHaveTitle('Systems / Vishn');
 await expect(page.locator('main h1')).toContainText('An operating foundation under development.');
 await expect(page.locator('.v2-systems-grid article')).toHaveCount(4);
 await expect(page.locator('main')).toContainText('event 1418');
 await expect(page.locator('main')).toContainText('event 1419');
 await expect(page.locator('main')).toContainText('zero persisted results');
 await expect(page.locator('main')).toContainText('zero independently verified execution records');
 await expect(page.locator('iframe')).toHaveCount(0);
 await expect(page.locator('a[href*="vidh.pages.dev"]')).toHaveCount(0);
});
