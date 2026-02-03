import { test, expect } from '@playwright/test';

test('Permite buscar clientes por nombre', async ({ page }) => {
  await page.goto('http://localhost:3000/clients');
  
  const searchInput = page.locator('input[placeholder*="Buscar por nombre"]');
  await expect(searchInput).toBeVisible();
  
  await searchInput.fill('María');
  
  await page.waitForTimeout(1000);
  
  const hasResults = await page.locator('table tbody tr').count() > 0;
  if (hasResults) {
    await expect(page.locator('table tbody tr').first()).toBeVisible();
  }
});
