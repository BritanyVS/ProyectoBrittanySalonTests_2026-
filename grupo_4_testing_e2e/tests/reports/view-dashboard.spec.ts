import { test, expect } from "@playwright/test";

test("TC-REP-001: Verificar que el tablero de reportes carga correctamente para ADMIN", async ({ page }) => {
  await page.goto("http://localhost:3000/login");
  await page.getByRole("textbox", { name: "Correo electrónico" }).fill("dani@gmail.com");
  await page.getByRole("textbox", { name: "Contraseña" }).fill("IsaacRik@1");
  await page.getByRole("button", { name: "Ingresar" }).click();

  await page.goto("http://localhost:3000/dashboard/reports");
  await expect(page).toHaveURL(/dashboard\/reports/i);

  await expect(page.getByRole("heading", { name: /Tablero de Reportes/i })).toBeVisible({ timeout: 10000 });
  await expect(page.getByText(/Resumen general y visualizaciones/i)).toBeVisible();
});
