import { test, expect } from '@playwright/test';

const BASE_URL = 'http://localhost:3000';

test('La página de productos carga y muestra el título correcto', async ({ page }) => {
  await page.goto(`${BASE_URL}/products`);
  const heading = page.locator('h1');
  await expect(heading).toBeVisible();
  await expect(heading).toHaveText('Productos');
});
