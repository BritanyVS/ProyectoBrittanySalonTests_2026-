import { test, expect } from "@playwright/test";

test("TC-REP-007: Verificar que el gráfico de top 5 clientes más fieles se muestra", async ({ page }) => {
  await page.goto("http://localhost:3000/login");
  await page.getByRole("textbox", { name: "Correo electrónico" }).fill("dani@gmail.com");
  await page.getByRole("textbox", { name: "Contraseña" }).fill("IsaacRik@1");
  await page.getByRole("button", { name: "Ingresar" }).click();

  await page.goto("http://localhost:3000/dashboard/reports");

  await expect(page.getByText(/Clientes más fieles/i)).toBeVisible({ timeout: 10000 });
  await expect(page.getByText(/Top 5 por citas completadas/i)).toBeVisible();

  await expect(
    page.getByText(/No hay datos/i).or(page.locator(".recharts-responsive-container"))
  ).toBeVisible({ timeout: 15000 });
});
