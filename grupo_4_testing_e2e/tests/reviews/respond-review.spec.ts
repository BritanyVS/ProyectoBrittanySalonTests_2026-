import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('http://localhost:3000/login');
  await page.getByRole('textbox', { name: 'Correo electrónico' }).dblclick();
  await page.getByRole('textbox', { name: 'Correo electrónico' }).fill('empleado@gmail.com');
  await page.getByRole('textbox', { name: 'Contraseña' }).click();
  await page.getByRole('textbox', { name: 'Contraseña' }).click();
  await page.getByRole('textbox', { name: 'Contraseña' }).fill('LuisRivera22.');
  await page.getByRole('button', { name: 'Ingresar' }).click();
  await page.getByRole('button', { name: ' Responder' }).click();
  await page.locator('#sw-response').dblclick();
  await page.locator('#sw-response').press('CapsLock');
  await page.locator('#sw-response').fill('M');
  await page.locator('#sw-response').press('CapsLock');
  await page.locator('#sw-response').fill('Muchas gracias');
  await page.getByRole('button', { name: 'Guardar' }).click();
});
