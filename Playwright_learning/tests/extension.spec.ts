import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://demowebshop.tricentis.com/');
  await expect(page.getByRole('link', { name: 'Camera, photo' }));
  await expect(page.locator('body')).toContainText('Camera, photo');
});