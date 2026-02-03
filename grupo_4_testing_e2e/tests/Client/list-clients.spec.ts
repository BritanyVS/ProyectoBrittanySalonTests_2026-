import { test, expect } from '@playwright/test';

test('Permite ver la lista de clientes activos', async ({ page }) => {
  await page.goto('http://localhost:3000/clients');
  
  await expect(page).toHaveURL(/.*clients/);
  await expect(page.locator('h1')).toContainText('Clientes Activos');
  
  await expect(page.locator('table')).toBeVisible({ timeout: 5000 });
});
