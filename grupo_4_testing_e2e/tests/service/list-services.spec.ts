import { test, expect } from '@playwright/test';

test('Lista los servicios registrados', async ({ page }) => {
  await page.goto('http://localhost:3000/services');
  await expect(page.locator('table')).toBeVisible();
  await expect(page.locator('tbody tr')).not.toHaveCount(0);
});