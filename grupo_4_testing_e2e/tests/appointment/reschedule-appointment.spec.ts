import { test, expect } from '@playwright/test';

test('Reagendar una cita', async ({ page }) => {
  await page.goto('http://localhost:3000/appointments');
  await page.locator('button[title="Editar"],button:has-text("Reagendar")').first().click();
  await expect(page.locator('input[name="date"]')).toBeVisible();
  await page.fill('input[name="date"]', '2099-12-30');
  await page.click('button[type="submit"]');
  await expect(page.locator('.swal2-title')).toContainText('actualizada', { timeout: 5000 });
});
