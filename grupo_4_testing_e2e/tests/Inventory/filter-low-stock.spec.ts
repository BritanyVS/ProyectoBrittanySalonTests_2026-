import { test, expect } from '@playwright/test';
test('Permite filtrar inventarios con bajo stock', async ({ page }) => {
  await page.goto('http://localhost:3000/inventories');
  await page.waitForSelector('table');
  const lowStockCheckbox = page.locator('input#lowStockOnly');
  await expect(lowStockCheckbox).toBeVisible();
  await lowStockCheckbox.check();
  await page.waitForTimeout(500);
  await expect(lowStockCheckbox).toBeChecked();
  await expect(page.locator('text=/Mostrando \\d+/')).toBeVisible();
  await page.locator('button:has-text("Limpiar filtros")').click();
  await expect(lowStockCheckbox).not.toBeChecked();
});
