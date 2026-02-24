import { test, expect } from '@playwright/test';
test('Permite desactivar un inventario desde la tabla', async ({ page }) => {
  await page.goto('http://localhost:3000/inventories');
  await page.waitForSelector('table');
  const inventoryRow = page
    .locator('table tbody tr')
    .filter({
      has: page.locator('span.bg-success', { hasText: 'Activo' })
    })
    .first();
  await expect(inventoryRow).toBeVisible();
  await inventoryRow.locator('button.btn-outline-danger').click();
  await expect(page.locator('.swal2-popup')).toBeVisible();
  await page.locator('.swal2-confirm').click();
  await expect(page.locator('.swal2-title')).toContainText(/éxito|desactivado/i, { timeout: 5000 });
});
