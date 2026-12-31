import {test,expect} from '@playwright/test';
const baseURL=process.env.BASE_URL||'https://vishn.pages.dev';
test('legacy product route now presents the intelligence foundation, not a disconnected product embed',async({page})=>{
 await page.goto(new URL('/product',baseURL).toString(),{waitUntil:'domcontentloaded'});
 await expect(page).toHaveTitle('Systems / Vishn');
 await expect(page.locator('main h1')).toContainText('Build the intelligence before building around it.');
 await expect(page.locator('main')).toContainText('The current foundation implements parts of that loop.');
 await expect(page.locator('iframe')).toHaveCount(0);
 await expect(page.getByRole('link',{name:/Core engineering repository/})).toHaveAttribute('href','https://github.com/Vishn-AI/VishnAI');
});
