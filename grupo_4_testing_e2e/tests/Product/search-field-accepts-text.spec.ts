import { test, expect } from '@playwright/test';

const BASE_URL = 'http://localhost:3000';

test('El campo de búsqueda está presente y acepta texto', async ({ page }) => {
  await page.goto(`${BASE_URL}/products`);
  const searchInput = page.locator('input[type="text"], input[placeholder*="uscar"]').first();
  await expect(searchInput).toBeVisible();
  await searchInput.fill('shampoo');
  await expect(searchInput).toHaveValue('shampoo');
});
