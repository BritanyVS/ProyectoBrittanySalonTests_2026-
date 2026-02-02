import { test, expect } from '@playwright/test';

test('Mensaje de confirmación exitoso al eliminar servicio', async ({ page }) => {
  await page.goto('http://localhost:3000/services');
  await page.locator('button[title="Eliminar"]').first().click();
  await page.locator('.swal2-confirm').click();
  await expect(page.locator('.swal2-title')).toHaveText('¡Eliminado!', { timeout: 5000 });
});
