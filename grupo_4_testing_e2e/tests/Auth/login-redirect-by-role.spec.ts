import { test, expect } from "@playwright/test";

async function doLogin(page: any, email: string, password: string) {
  await page.goto("http://localhost:3000/login");

  await page.getByPlaceholder("Correo electrónico").fill(email);
  await page.getByPlaceholder("Contraseña").fill(password);

  await page.getByRole("button", { name: /^Ingresar$/i }).click();
}

test.describe("Auth - Login y redirección por rol", () => {

  test("Login exitoso (EMPLOYEE) redirige a dashboard", async ({ page }) => {
    // Precondición: usuario EMPLOYEE válido
    await doLogin(page, "danielcheves30@gmail.com", "IsaacRik@1");

    // Validación principal
    await expect(page).toHaveURL(/\/dashboard$/i);
  });

  test("Login exitoso (CLIENT) redirige a dashboard", async ({ page }) => {
    
    await doLogin(page, "isaac@gmail.com", "IsaacRik@1");

    // Validación principal
    await expect(page).toHaveURL(/\/dashboard$/i);
  });

});