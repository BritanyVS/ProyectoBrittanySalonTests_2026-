import { test, expect } from '@playwright/test';

test('El sistema despliega un formulario con los campos requeridos para crear servicio', async ({ page }) => {
  await page.goto('http://localhost:3000/services/create');

  await expect(page.locator('input[name="serviceName"]')).toBeVisible();
  await expect(page.locator('textarea[name="serviceDescription"]')).toBeVisible();
  await expect(page.locator('input[name="price"]')).toBeVisible();
  await expect(page.locator('input[name="durationMinutes"]')).toBeVisible();
  await expect(page.locator('input[type="file"][name="imageUrl"]')).toBeVisible();
});
