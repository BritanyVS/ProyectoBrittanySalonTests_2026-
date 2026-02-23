import { test, expect } from '@playwright/test';
test('Permite ver los detalles de un inventario en el modal', async ({ page }) => {
  await page.goto('http://localhost:3000/inventories');
  await page.waitForSelector('table');
  const firstRow = page.locator('table tbody tr').first();
  await expect(firstRow).toBeVisible();
  await firstRow.locator('button.btn-outline-info').click();
  await expect(page.locator('.modal-title')).toContainText('Detalles del Inventario', { timeout: 5000 });
  const modalBody = page.locator('.modal-body');
  await expect(modalBody).toContainText(/PRODUCTO/i);
  await expect(modalBody).toContainText(/CANTIDAD/i);
  await expect(modalBody).toContainText(/MÍNIMO/i);
  await expect(modalBody).toContainText(/MÁXIMO/i);
  await expect(modalBody).toContainText(/UBICACIÓN/i);
  await expect(modalBody).toContainText(/ESTADO/i);
  await page.locator('.modal-footer button:has-text("Cerrar")').click();
  await expect(page.locator('.modal')).toBeHidden();
});
