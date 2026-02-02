import { test, expect } from '@playwright/test';

test('Actualizar estado de cita', async ({ page }) => {
  await page.goto('http://localhost:3000/appointments');
  await page.locator('button[title="Editar"],button:has-text("Estado")').first().click();
  await page.selectOption('select[name="appointmentStatus"]', 'completada');
  await page.click('button[type="submit"]');
  await expect(page.locator('.swal2-title')).toContainText('actualizada', { timeout: 5000 });
});
