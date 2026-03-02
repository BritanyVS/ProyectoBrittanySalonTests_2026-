import { test, expect } from "@playwright/test";

test("TC-REP-002: Verificar que las tarjetas de resumen del negocio se muestran correctamente", async ({ page }) => {
  await page.goto("http://localhost:3000/login");
  await page.getByRole("textbox", { name: "Correo electrónico" }).fill("dani@gmail.com");
  await page.getByRole("textbox", { name: "Contraseña" }).fill("IsaacRik@1");
  await page.getByRole("button", { name: "Ingresar" }).click();

  await page.goto("http://localhost:3000/dashboard/reports");

  await expect(page.getByText("Ingresos")).toBeVisible({ timeout: 10000 });
  await expect(page.getByText("Citas completadas")).toBeVisible();
  await expect(page.getByText("Clientes activos")).toBeVisible();
  await expect(page.getByText("Servicios activos")).toBeVisible();
});
