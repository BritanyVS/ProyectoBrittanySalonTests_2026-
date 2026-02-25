import { test, expect } from '@playwright/test';

test('Permite crear un inventario exitosamente', async ({ page }) => {
  await page.goto('http://localhost:3000/inventories/create');
  await expect(page.locator('h3')).toContainText('Registrar Inventario');
  const productSelect = page.locator('select[name="productId"]');
  await expect(productSelect).toBeVisible();
  await page.waitForTimeout(1000);
  await productSelect.selectOption({ index:  5});
  await page.fill('input[name="quantity"]', '100');
  await page.fill('input[name="minimumStock"]', '10');
  await page.fill('input[name="maximumStock"]', '200');
  await page.fill('input[name="location"]', 'Bodega A - Estante 1');
  await page.fill('textarea[name="notes"]', 'Inventario de prueba E2E');
  await page.click('button[type="submit"]');
  await expect(page.locator('.swal2-popup')).toBeVisible({ timeout: 5000 });
  await page.locator('.swal2-confirm').click();
  await expect(page.locator('.swal2-title')).toContainText(/éxito|exitosamente/i, { timeout: 5000 });
});
