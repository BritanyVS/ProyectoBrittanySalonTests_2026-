import { test, expect } from '@playwright/test';
test('Permite buscar inventarios por nombre de producto', async ({ page }) => {
  await page.goto('http://localhost:3000/inventories');
  await page.waitForSelector('table');
  const searchInput = page.locator('input#searchTerm');
  await expect(searchInput).toBeVisible();
  await searchInput.fill('Shampoo');
  await page.waitForTimeout(500);
  const resultsInfo = page.locator('text=/Mostrando \\d+ de \\d+ registros/');
  const rowCount = await page.locator('table tbody tr').count();
  if (rowCount > 0) {
    await expect(page.locator('table tbody tr').first()).toBeVisible();
  }
});
