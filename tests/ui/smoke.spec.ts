import { test, expect } from '@playwright/test';

test('PROJ-T000 app opens', async ({ page }) => {
  test.skip(!process.env.UI_URL, 'UI_URL is not set');
  await page.goto('/');
  await expect(page.locator('body')).toBeVisible();
});
