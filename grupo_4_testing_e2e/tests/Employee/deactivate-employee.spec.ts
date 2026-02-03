import { test, expect } from '@playwright/test';

test('Permite desactivar un empleado mediante el botón eliminar', async ({ page }) => {
  await page.goto('http://localhost:3000/employees');

  await page.waitForSelector('table');

  const activeEmployeeRow = page
    .locator('table tbody tr')
    .filter({
      has: page.locator('span.bg-success', { hasText: 'Activo' })
    })
    .first();

  await expect(activeEmployeeRow).toBeVisible();

  await activeEmployeeRow
    .locator('button.btn-outline-danger')
    .click();

  await page.locator('.swal2-confirm').click();

  await expect(page.locator('.swal2-title')).toContainText('¡Eliminado!');
});
