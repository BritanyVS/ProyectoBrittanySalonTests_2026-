import { test, expect } from '@playwright/test';

test('Permite editar un cliente exitosamente', async ({ page }) => {
  await page.goto('http://localhost:3000/clients');
  
  await page.waitForSelector('table');
  const activeClientRow = page.locator('table tbody tr').first();
  await expect(activeClientRow).toBeVisible();

  await activeClientRow.locator('a[href*="/clients/update/"]').click();
  await page.waitForLoadState('networkidle');
  await expect(page.locator('text=Cargando...')).toHaveCount(0);
  const nameInput = page.locator('input[name="name"]');
  await expect(nameInput).toBeVisible();

  await nameInput.fill('Cliente Editado Test');
  await page.fill('input[name="phone"]', '88887777');

  await page.getByRole('button', { name: /actualizar/i }).click();

  await expect(page.locator('.swal2-popup')).toBeVisible({ timeout: 10000 });
  await expect(page.locator('.swal2-title')).toContainText(/éxito/i, { timeout: 5000 });
});
