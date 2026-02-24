import { test, expect } from '@playwright/test';
test('Permite reactivar un inventario desactivado', async ({ page }) => {
  await page.goto('http://localhost:3000/inventories/deactivated');
  await expect(page.locator('h1')).toContainText('Inventarios Desactivados');
  await page.waitForSelector('table');
  const rows = page.locator('table tbody tr');
  const rowCount = await rows.count();
  if (rowCount > 0) {
    const emptyMessage = page.locator('text="No hay inventarios desactivados"');
    const isEmpty = await emptyMessage.isVisible();
    if (!isEmpty) {
      const firstRow = rows.first();
      await expect(firstRow.locator('span.bg-danger')).toContainText('Inactivo');
      await firstRow.locator('button.btn-outline-success').click();
      await expect(page.locator('.swal2-popup')).toBeVisible();
      await page.locator('.swal2-confirm').click();
      await expect(page.locator('.swal2-title')).toContainText(/éxito|reactivado/i, { timeout: 5000 });
    }
  }
  await expect(page.locator('a:has-text("Volver a Activos")')).toBeVisible();
});
