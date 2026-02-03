import { test, expect } from '@playwright/test';

test('Permite desactivar un cliente desde la tabla de clientes activos', async ({ page }) => {
  await page.goto('http://localhost:3000/clients');

  // Esperar tabla cargada
  await page.waitForSelector('table');

  // Tomar el primer cliente activo
  const activeClientRow = page
    .locator('table tbody tr')
    .filter({
      has: page.locator('span.bg-success', { hasText: 'Activo' })
    })
    .first();

  await expect(activeClientRow).toBeVisible();

  // Guardar nombre del cliente para validarlo luego
  const clientName = await activeClientRow.locator('strong').innerText();

  // 🗑️ Click botón eliminar/desactivar
  await activeClientRow.locator('button.btn-outline-danger').click();

  // Esperar modal SweetAlert
  await expect(page.locator('.swal2-popup')).toBeVisible();

  // Confirmar desactivación
  await page.locator('.swal2-confirm').click();

  // Validar mensaje de éxito
  await expect(page.locator('.swal2-title')).toContainText('¡Desactivado!');

  // Esperar que la tabla se refresque
  await page.waitForTimeout(1000);

  // 🔥 VALIDACIÓN REAL: el cliente ya no debe aparecer en activos
  await expect(page.locator('table')).not.toContainText(clientName);
});
