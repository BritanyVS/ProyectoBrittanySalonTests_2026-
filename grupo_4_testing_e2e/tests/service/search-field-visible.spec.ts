import { test, expect } from '@playwright/test';

test('Existe un campo de búsqueda de servicios', async ({ page }) => {
  await page.goto('http://localhost:3000/services');
  await expect(page.locator('input#searchTerm[placeholder*="Buscar"]')).toBeVisible();
  await expect(page.locator('label[for="searchTerm"]')).toContainText('Buscar servicio');
});
