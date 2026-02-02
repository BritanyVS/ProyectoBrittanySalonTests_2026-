import { test, expect } from '@playwright/test';

test('Permite crear un servicio exitosamente', async ({ page }) => {
  await page.goto('http://localhost:3000/services/create');

  await page.fill('input[name="serviceName"]', 'Corte de prueba');
  await page.fill('textarea[name="serviceDescription"]', 'Servicio de prueba automatizada');
  await page.fill('input[name="price"]', '150');
  await page.fill('input[name="durationMinutes"]', '45');
  await page.selectOption('select[name="serviceType"]', 'Cabello');
  await page.setInputFiles('input[name="imageUrl"]', 'assets/th.webp');
  await page.click('button[type="submit"]');
  await expect(page.locator('.swal2-title')).toHaveText('¡Éxito!', { timeout: 5000 });
});
