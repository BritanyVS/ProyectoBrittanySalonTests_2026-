import { test, expect } from '@playwright/test';

test('Permite editar un empleado exitosamente', async ({ page }) => {
  await page.goto('http://localhost:3000/employees');

  await page.waitForSelector('table');

  const activeEmployeeRow = page
    .locator('table tbody tr')
    .filter({
      has: page.locator('span.bg-success', { hasText: 'Activo' })
    })
    .first();

  await expect(activeEmployeeRow).toBeVisible();

  // Ir a editar
  await activeEmployeeRow
    .locator('a[href*="/employees/update/"]')
    .first()
    .click();

  // Esperar que cargue el form
  await page.waitForLoadState('networkidle');
  await expect(page.locator('text=Cargando...')).toHaveCount(0);

  const nameInput = page.locator('input[name="name"]');
  await expect(nameInput).toBeVisible();

  // Editar solo los campos necesarios (sin números en el nombre)
  await nameInput.fill('Empleado Editado Test');
  await page.fill('input[name="phone"]', '88887777');
  
  // Seleccionar especialidad por valor
  await page.selectOption('select[name="specialty"]', 'Peluquería');

  // Click en el botón de actualizar
  await page.getByRole('button', { name: /actualizar/i }).click();

  // Validación
  await expect(page.locator('.swal2-popup')).toBeVisible({ timeout: 10000 });
  await expect(page.locator('.swal2-title')).toContainText(/éxito/i, { timeout: 5000 });
});
