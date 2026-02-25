import { test, expect } from '@playwright/test';

const BASE_URL = 'http://localhost:3000';

test('El botón "Desactivados" está visible y redirige a la ruta correcta', async ({ page }) => {
  await page.goto(`${BASE_URL}/products`);
  const deactivatedBtn = page.locator('a[href="/products/deactivated"]');
  await expect(deactivatedBtn).toBeVisible();
  await deactivatedBtn.click();
  await expect(page).toHaveURL(`${BASE_URL}/products/deactivated`);
});
