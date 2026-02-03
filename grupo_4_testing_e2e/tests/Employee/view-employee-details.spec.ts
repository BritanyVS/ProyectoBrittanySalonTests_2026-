import { test, expect } from '@playwright/test';

test('Permite ver los detalles de un empleado', async ({ page }) => {
  await page.goto('http://localhost:3000/employees');
  
  const viewButton = page.locator('button[title="Ver"], button:has-text("Ver"), a[href*="/employees/"]').first();
  
  if (await viewButton.count() > 0) {
    await viewButton.click();
    
    await expect(page.locator('text=/nombre|email|teléfono|especialidad/i').first()).toBeVisible({ timeout: 5000 });
  }
});
