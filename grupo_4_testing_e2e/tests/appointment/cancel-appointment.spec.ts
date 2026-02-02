import { test, expect } from '@playwright/test';

test('Cancelar una cita', async ({ page }) => {
  await page.goto('http://localhost:3000/appointments');
  await page.locator('button:has-text("Cancelar")').first().click();
  await page.locator('.swal2-confirm').click();
  await expect(page.locator('.swal2-title')).toContainText('cancelada', { timeout: 5000 });
});
