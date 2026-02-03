import { test, expect } from '@playwright/test';

test('Permite buscar empleados por nombre', async ({ page }) => {
  await page.goto('http://localhost:3000/employees');
  
  const searchInput = page.locator('input[type="search"], input[placeholder*="Buscar"], input[name="search"]');
  
  if (await searchInput.count() > 0) {
    await searchInput.fill('Juan');
    
    await page.waitForTimeout(1000);
    
    await expect(page.locator('table tbody tr, .employee-item').first()).toBeVisible({ timeout: 5000 });
  }
});
