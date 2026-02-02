import { test, expect } from '@playwright/test';

test('Permite editar un servicio exitosamente', async ({ page }) => {
  await page.goto('http://localhost:3000/services');
  await page.locator('button[title="Editar"]').first().click();
  await expect(page.locator('input[name="serviceName"]')).toBeVisible();
    await page.fill('input[name="serviceName"]', 'Servicio Editado');
    await page.click('button[type="submit"]');
    await expect(page.locator('.swal2-title')).toHaveText('¡Actualizado!', { timeout: 5000 });
});
