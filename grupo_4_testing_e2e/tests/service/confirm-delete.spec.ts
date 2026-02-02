import { test, expect } from '@playwright/test';

test('Confirma antes de eliminar servicio', async ({ page }) => {
  await page.goto('http://localhost:3000/services');
  await page.locator('button[title="Eliminar"]').first().click();
  await expect(page.locator('.swal2-title')).toHaveText('¿Eliminar servicio?', { timeout: 5000 });
});
