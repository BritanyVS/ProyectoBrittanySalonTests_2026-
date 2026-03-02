import { test, expect } from "@playwright/test";

test("TC-REP-009: Verificar que el gráfico de top servicios se muestra correctamente", async ({ page }) => {
  await page.goto("http://localhost:3000/login");
  await page.getByRole("textbox", { name: "Correo electrónico" }).fill("dani@gmail.com");
  await page.getByRole("textbox", { name: "Contraseña" }).fill("IsaacRik@1");
  await page.getByRole("button", { name: "Ingresar" }).click();

  await page.goto("http://localhost:3000/dashboard/reports");

  await expect(page.getByText(/Top servicios/i)).toBeVisible({ timeout: 10000 });
  await expect(page.getByText(/Citas completadas e ingresos/i)).toBeVisible();

  await expect(
    page.getByText(/No hay datos/i).or(page.locator(".recharts-responsive-container"))
  ).toBeVisible({ timeout: 15000 });
});
