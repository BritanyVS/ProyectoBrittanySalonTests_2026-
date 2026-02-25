import { test, expect } from '@playwright/test';

test('Actualizar una reseña existente', async ({ page }) => {
  await page.goto('http://localhost:3000/login');
  await page.getByRole('textbox', { name: 'Correo electrónico' }).fill('rivera@gmail.com');
  await page.getByRole('textbox', { name: 'Contraseña' }).fill('Rivera123$');
  await page.getByRole('button', { name: 'Ingresar' }).click();

  await page.getByTitle('Editar reseña').first().click();

  await page.getByText('Buenpaaaaaa', { exact: true }).click();
  await page.getByText('Buenpaaaaaa', { exact: true }).fill('Cambiar a reseña actualizada');

  await page.getByRole('button', { name: 'Guardar' }).click();

  await expect(page.getByText('actualizada|guardada', { exact: false })).toBeVisible({ timeout: 5000 });
});
