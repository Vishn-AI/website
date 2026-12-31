import {test,expect} from '@playwright/test';
const baseURL=process.env.BASE_URL||'https://vishn.pages.dev';
test('primary navigation contains only the four institutional sections',async({page})=>{
 await page.goto(baseURL,{waitUntil:'domcontentloaded'});
 const left=page.locator('.vh-nav a'),right=page.locator('.vh-nav-right a');
 await expect(left).toHaveText(['Research','Policy']);
 await expect(right).toHaveText(['Company','Systems']);
 await expect(page.locator('.vh-footer-contact a')).toHaveCount(0);
 await expect(page.locator('.v2-footer-contact a')).toHaveCount(3);
 await expect(page.locator('.v2-footer-description')).not.toContainText('dhairytopia@gmail.com');
});
test('legacy commercial and safety routes are no longer primary pages',async({page})=>{
 for(const path of ['/product','/safety','/intelligence']){
  await page.goto(new URL(path,baseURL).toString(),{waitUntil:'domcontentloaded'});
  await expect(page.locator('main h1')).toContainText('This page is not here.');
 }
});