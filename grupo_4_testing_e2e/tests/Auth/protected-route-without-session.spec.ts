import { test, expect } from "@playwright/test";

test("Ruta protegida sin sesión: redirige a /login (inventories)", async ({ page }) => {
  // Asegurar que no haya sesión previa
  await page.context().clearCookies();
  await page.addInitScript(() => {
    localStorage.clear();
    sessionStorage.clear();
  });

  // Intentar entrar directo a una ruta protegida
  await page.goto("http://localhost:3000/inventories");

  // Validación: debe mandar a login
  await expect(page).toHaveURL(/\/login/i);

  // Validación extra (simple) de que estamos en la pantalla correcta
  await expect(page.getByRole("button", { name: /^Ingresar$/i })).toBeVisible();

  // Comentario: esta prueba confirma el guard (useAuthGuard) cuando NO hay token/user.
});