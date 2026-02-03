import { test, expect } from '@playwright/test';

test('Permite ver la lista de empleados', async ({ page }) => {
  await page.goto('http://localhost:3000/employees');
  
  await expect(page).toHaveURL(/.*employees/);
  
  await expect(page.locator('table, .employee-list, [data-testid="employee-list"]').first()).toBeVisible({ timeout: 5000 });
});
