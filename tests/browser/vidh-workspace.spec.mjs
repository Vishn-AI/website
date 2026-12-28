import { test, expect } from '@playwright/test';

const baseURL = process.env.BASE_URL || 'https://vishn.pages.dev';

test('VIDH answers a supported workspace question and opens Work', async ({ page }) => {
  await page.goto(new URL('/product', baseURL).toString(), { waitUntil: 'domcontentloaded' });
  const app = page.frameLocator('iframe[title="VIDH business operations workspace"]');
  await expect(app.locator('#welcome')).toContainText('Good work begins with clear evidence.');
  const responsePromise = page.waitForResponse(response => response.url().includes('/api/intelligence/respond'), { timeout: 20_000 });
  await app.locator('.quick-prompts [data-prompt="What can you do?"]').click();
  await expect(app.locator('#messages .chat-message.user').last()).toContainText('What can you do?');
  const response = await responsePromise;
  expect(response.status()).toBe(200);
  const payload = await response.json();
  expect(payload.reply?.answer).toBeTruthy();
  const reply = app.locator('#messages .chat-message.assistant .message-body').last();
  await expect(reply).toBeVisible({ timeout: 8_000 });
  await expect(reply).toContainText(payload.reply.answer.slice(0, 45));
  await app.locator('#work-link').click();
  await expect(app.locator('#activity-panel h2')).toHaveText('Work');
  await expect(app.locator('#activity-list')).toBeVisible();
});
