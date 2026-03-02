import { test, expect } from "@playwright/test";

test("Login inválido (401): muestra mensaje de error y permanece en /login", async ({ page }) => {
  await page.goto("http://localhost:3000/login");

  // Credenciales inválidas a propósito
  await page.getByPlaceholder("Correo electrónico").fill("noexiste@gmail.com");
  await page.getByPlaceholder("Contraseña").fill("ClaveIncorrecta123!");

  await page.getByRole("button", { name: /^Ingresar$/i }).click();

  // Validación principal: se queda en login
  await expect(page).toHaveURL(/\/login$/i);

  // Validación del mensaje
  await expect(
    page.getByText(/correo electrónico o contraseña incorrectos/i)
  ).toBeVisible();

});