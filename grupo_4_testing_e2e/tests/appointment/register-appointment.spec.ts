import { test, expect } from '@playwright/test';

test('Registrar una cita exitosamente', async ({ page }) => {
  await page.goto('http://localhost:3000/appointment');
  await page.fill('input[name="fullName"]', 'Test User');
  await page.fill('input[name="phone"]', '88888888');
  await page.fill('input[name="email"]', 'test@example.com');
  await page.fill('input[name="date"]', '2099-12-31');
  await page.fill('input[name="time"]', '10:00');
  await page.selectOption('select', { index: 1 });
  await page.click('button:has-text("Agregar")');
  await page.click('button[type="submit"]');
  await expect(page.locator('.swal2-title')).toContainText('creada exitosamente', { timeout: 5000 });
});
