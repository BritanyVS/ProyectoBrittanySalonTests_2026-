import { test, expect } from '@playwright/test';

const BASE_URL = 'http://localhost:3000';

test('El botón "Categorías" está presente en la página de productos', async ({ page }) => {
  await page.goto(`${BASE_URL}/products`);
  const categoriesBtn = page.locator('a[href="/categories"]');
  await expect(categoriesBtn).toBeVisible();
  await expect(categoriesBtn).toContainText('Categorías');
});
