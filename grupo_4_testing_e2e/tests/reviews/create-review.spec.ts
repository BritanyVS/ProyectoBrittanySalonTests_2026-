import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('http://localhost:3000/login');
  await page.getByText('¿Olvidaste tu contraseña?Ingresar').click();
  await page.getByRole('textbox', { name: 'Correo electrónico' }).click();
  await page.getByRole('textbox', { name: 'Correo electrónico' }).fill('rivera@gmail.com');
  await page.getByRole('textbox', { name: 'Contraseña' }).click();
  await page.getByRole('textbox', { name: 'Contraseña' }).fill('Rivera123$');
  await page.getByRole('button', { name: 'Ingresar' }).click();
  await page.getByRole('button', { name: 'Luis Rivera Lópe Luis Rivera' }).click();
  await page.getByRole('radio', { name: '5 stars' }).click();
  await page.getByRole('textbox', { name: 'Cuéntanos tu experiencia (mí' }).fill('Muy buena experiencia');
  await page.getByRole('button', { name: 'Enviar reseña' }).click();
  await page.getByRole('button', { name: 'Si, enviar' }).click();
});