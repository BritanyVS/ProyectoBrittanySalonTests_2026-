import { test, expect } from '@playwright/test';

test('Permite crear un cliente exitosamente', async ({ page }) => {
  await page.goto('http://localhost:3000/clients/create');
  
  await page.fill('input[name="name"]', 'María González');
  await page.fill('input[name="email"]', 'maria.gonzalez@example.com');
  await page.fill('input[name="phone"]', '88887777');
  await page.fill('input[name="password"]', 'Password123!');
  
  const imageInput = page.locator('input[type="file"]');
  if (await imageInput.count() > 0) {
    await imageInput.setInputFiles('assets/th.webp');
  }
  
  await page.click('button:has-text("Crear Cliente")');
  
  await expect(page.locator('.swal2-title')).toContainText('¡Éxito!', { timeout: 5000 });
});
