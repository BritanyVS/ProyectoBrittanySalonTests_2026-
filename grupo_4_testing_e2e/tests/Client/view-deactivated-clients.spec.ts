import { test, expect } from '@playwright/test';

test('Permite ver la lista de clientes desactivados', async ({ page }) => {
  await page.goto('http://localhost:3000/clients');
  
  await page.click('a:has-text("Desactivados")');
  
  await expect(page).toHaveURL(/.*clients\/deactivated/);
  await expect(page.locator('h1')).toContainText('Clientes Desactivados');
  
  await expect(page.locator('table')).toBeVisible({ timeout: 5000 });
});
