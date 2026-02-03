import { test, expect } from '@playwright/test';

test('Permite crear un empleado exitosamente', async ({ page }) => {
  await page.goto('http://localhost:3000/employees/create');
  
  // Llenar formulario de empleado
  await page.fill('input[name="name"]', 'Juan Pérez');
  await page.fill('input[name="email"]', 'juan.perez@example.com');
  await page.fill('input[name="phone"]', '88888888');
  await page.fill('input[name="password"]', 'Password123!');
  
  // Seleccionar especialidad del dropdown
  await page.selectOption('select[name="specialty"]', 'Peluquería');
  
  // Subir imagen si el campo existe
  const imageInput = page.locator('input[type="file"]');
  if (await imageInput.count() > 0) {
    await imageInput.setInputFiles('assets/th.webp');
  }
  
  // Enviar formulario
  await page.click('button:has-text("Crear Empleado")');
  
  // Verificar mensaje de éxito
  await expect(page.locator('.swal2-title, .success-message')).toContainText(/éxito|creado|exitoso/i, { timeout: 5000 });
});
