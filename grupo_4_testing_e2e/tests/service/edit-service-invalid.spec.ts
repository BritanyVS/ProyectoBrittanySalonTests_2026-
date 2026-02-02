import { test, expect } from '@playwright/test';

test('No permite datos inválidos al editar servicio', async ({ page }) => {
  await page.goto('http://localhost:3000/services');
  await page.locator('button[title="Editar"]').first().click();
  await expect(page.locator('input[name="serviceName"]')).toBeVisible();
  await page.fill('input[name="serviceName"]', '');
  await page.fill('input[name="price"]', '-100');
  await page.click('button[type="submit"]');
  const nameInput = await page.$('input[name="serviceName"]');
  const priceInput = await page.$('input[name="price"]');
  expect(await nameInput?.evaluate((el) => (el as HTMLInputElement).validationMessage)).not.toBe('');
  expect(await priceInput?.evaluate((el) => (el as HTMLInputElement).validationMessage)).not.toBe('');
});
