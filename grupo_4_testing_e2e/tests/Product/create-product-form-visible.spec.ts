import { test, expect } from '@playwright/test';

const BASE_URL = 'http://localhost:3000';

test('La página de creación de producto muestra el formulario con el campo nombre', async ({ page }) => {
  await page.goto(`${BASE_URL}/products/create`);
  const nameInput = page.locator('input[name="productName"], input[id="productName"], input[placeholder*="nombre"], input[placeholder*="Nombre"]').first();
  await expect(nameInput).toBeVisible();
});
