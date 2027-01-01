import {test,expect} from '@playwright/test';
const baseURL=process.env.BASE_URL||'https://vishn.pages.dev';
test('primary navigation contains only the four institutional sections',async({page})=>{
 await page.goto(baseURL,{waitUntil:'domcontentloaded'});
 await expect(page.locator('.vishn-primary-nav a')).toHaveText(['Research','Systems','Policy','Company']);
 await expect(page.locator('.vishn-footer-contact')).toHaveAttribute('href','https://github.com/Vishn-AI/VishnAI/issues');
 await expect(page.locator('.vishn-footer-groups a[href="https://github.com/Vishn-AI/VishnAI"]')).toHaveCount(1);
 await expect(page.locator('.vishn-footer-identity')).not.toContainText('dhairytopia@gmail.com');
});
test('legacy commercial routes are not part of the public information architecture',async({page})=>{
 for(const path of ['/product','/safety','/intelligence']){
  await page.goto(new URL(path,baseURL).toString(),{waitUntil:'domcontentloaded'});
  await expect(page.locator('main h1')).toContainText('We could not find that page.');
 }
});
