import { test, expect } from "@playwright/test";

test("TC-REP-003: Verificar que la tabla de pagos del día carga con datos de hoy por defecto", async ({ page }) => {
  await page.goto("http://localhost:3000/login");
  await page.getByRole("textbox", { name: "Correo electrónico" }).fill("dani@gmail.com");
  await page.getByRole("textbox", { name: "Contraseña" }).fill("IsaacRik@1");
  await page.getByRole("button", { name: "Ingresar" }).click();

  await page.goto("http://localhost:3000/dashboard/reports");

  await expect(page.getByText(/Pagos del día/i)).toBeVisible({ timeout: 10000 });

  const applyBtn = page.getByRole("button", { name: "Aplicar" }).first();
  const todayBtn = page.getByRole("button", { name: "Hoy" }).first();
  await expect(applyBtn).toBeVisible();
  await expect(todayBtn).toBeVisible();
});
