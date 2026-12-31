import {test,expect} from '@playwright/test';
const baseURL=process.env.BASE_URL||'https://vishn.pages.dev';
test('product route presents a distinct commercial product boundary',async({page})=>{
 await page.goto(new URL('/product',baseURL).toString(),{waitUntil:'domcontentloaded'});
 await expect(page).toHaveTitle('Product / Vishn');
 await expect(page.locator('main h1')).toContainText('Research and commercial products have different jobs.');
 await expect(page.locator('main')).toContainText('Commercial products are distinct from Vishn');
 await expect(page.locator('main')).toContainText('Research asks what is possible');
 await expect(page.locator('iframe')).toHaveCount(0);
 await expect(page.getByRole('link',{name:/Product enquiries/})).toHaveAttribute('href','mailto:dhairytopia@gmail.com?subject=Vishn%20product%20enquiry');
});
