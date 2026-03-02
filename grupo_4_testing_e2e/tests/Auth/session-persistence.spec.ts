import { test, expect } from "@playwright/test";

// helper para login reutilizable
async function doLogin(page: any, email: string, password: string) {
  await page.goto("http://localhost:3000/login");

  await page.getByPlaceholder("Correo electrónico").fill(email);
  await page.getByPlaceholder("Contraseña").fill(password);

  await page.getByRole("button", { name: /^Ingresar$/i }).click();

  // Espera a que entre al sistema
  await expect(page).toHaveURL(/\/dashboard$/i);
}

test("Persistencia de sesión al recargar la página", async ({ page }) => {
  // LOGIN 
  await doLogin(page, "danielcheves30@gmail.com", "IsaacRik@1");

  // RECARGAR 
  await page.reload();

  await page.waitForLoadState("networkidle");

  // Debe seguir en área privada (no volver al login)
  await expect(page).not.toHaveURL(/\/login$/i);

  // Validación visual fuerte: navbar de usuario presente
  await expect(page.getByRole("button", { name: /salir/i })).toBeVisible();
});