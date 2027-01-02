import {test,expect} from '@playwright/test';
const baseURL=process.env.BASE_URL||'https://vishn.pages.dev';
test('primary navigation contains only the four institutional sections',async({page})=>{
 await page.goto(baseURL,{waitUntil:'domcontentloaded'});
 await expect(page.locator('.vh-nav a')).toHaveText(['Research','Policy','Company','Systems']);
 await expect(page.locator('.vh-footer-social a[aria-label="GitHub"]')).toHaveAttribute('href','https://github.com/Vishn-AI/VishnAI');
 await expect(page.locator('.vh-footer-group a[href="https://github.com/Vishn-AI/VishnAI"]')).toHaveCount(1);
 await expect(page.locator('.vh-footer-identity')).not.toContainText('@');
});
test('legacy commercial routes are not part of the public information architecture',async({page})=>{
 for(const path of ['/product','/safety','/intelligence']){
  await page.goto(new URL(path,baseURL).toString(),{waitUntil:'domcontentloaded'});
  await expect(page.locator('main h1')).toContainText('This page is not available.');
 }
});
