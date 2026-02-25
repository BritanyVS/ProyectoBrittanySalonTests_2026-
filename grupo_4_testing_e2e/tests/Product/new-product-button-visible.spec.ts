import { test, expect } from '@playwright/test';

const BASE_URL = 'http://localhost:3000';

test('El botón "Nuevo Producto" está visible en la página', async ({ page }) => {
  await page.goto(`${BASE_URL}/products`);
  const newProductBtn = page.locator('a[href="/products/create"]');
  await expect(newProductBtn).toBeVisible();
  await expect(newProductBtn).toContainText('Nuevo Producto');
});
