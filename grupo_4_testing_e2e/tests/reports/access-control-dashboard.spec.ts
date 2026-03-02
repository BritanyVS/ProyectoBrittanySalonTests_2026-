import { test, expect } from "@playwright/test";

test("TC-REP-010: Verificar que un usuario sin rol ADMIN o EMPLOYEE es redirigido al login", async ({ page }) => {
  // Intentar acceder directamente sin autenticación
  await page.goto("http://localhost:3000/dashboard/reports");

  // ProtectedRoute debe redirigir al login
  await expect(page).toHaveURL(/login/i, { timeout: 10000 });
  await expect(page.getByRole("button", { name: "Ingresar" })).toBeVisible();
});
