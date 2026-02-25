import { test, expect } from '@playwright/test';

const BASE_URL = 'http://localhost:3000';

test('El botón "Nuevo Producto" redirige a la página de creación', async ({ page }) => {
  await page.goto(`${BASE_URL}/products`);
  const newProductBtn = page.locator('a[href="/products/create"]');
  await newProductBtn.click();
  await expect(page).toHaveURL(`${BASE_URL}/products/create`);
});
