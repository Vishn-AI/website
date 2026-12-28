import { test, expect } from '@playwright/test';

const baseURL = process.env.BASE_URL || 'https://vishn.pages.dev';

test('VIDH answers a supported workspace question and opens Work', async ({ page }) => {
  await page.goto(new URL('/product', baseURL).toString(), { waitUntil: 'domcontentloaded' });
  const app = page.frameLocator('iframe[title="VIDH business operations workspace"]');
  await expect(app.locator('#welcome')).toContainText('Good work begins with clear evidence.');
  await app.locator('.quick-prompts [data-prompt="What can you do?"]').click();
  const reply = app.locator('#messages .chat-message.assistant .message-body').last();
  await expect(reply).toBeVisible({ timeout: 20_000 });
  await expect(reply).not.toBeEmpty();
  await app.locator('#work-link').click();
  await expect(app.locator('#activity-panel h2')).toHaveText('Work');
  await expect(app.locator('#activity-list')).toBeVisible();
});
