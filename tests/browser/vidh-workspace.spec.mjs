import {test,expect} from '@playwright/test';
const baseURL=process.env.BASE_URL||'https://vishn.pages.dev';
test('public workspace embed loads and exposes its evaluation boundary',async({page})=>{
 await page.goto(new URL('/product',baseURL).toString(),{waitUntil:'domcontentloaded'});
 const workspace=page.locator('iframe[title="Live business operations workspace"]');
 await expect(workspace).toBeVisible();
 await expect(workspace).toHaveAttribute('src','https://vidh.pages.dev/');
 const app=page.frameLocator('iframe[title="Live business operations workspace"]');
 await expect(app.locator('#welcome')).toContainText('Good work begins with clear evidence.');
 await expect(app.locator('.quick-prompts')).toBeVisible();
 await expect(app.locator('.quick-prompts [data-prompt]')).not.toHaveCount(0);
 const health=await app.locator('body').evaluate(async()=>{
  const response=await fetch('/api/health');
  return {status:response.status,body:await response.json()};
 });
 expect(health.status).toBe(200);
 expect(health.body.ok).toBe(true);
});
