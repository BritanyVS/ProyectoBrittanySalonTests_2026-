import { test, expect } from "@playwright/test";

test("TC-REP-006: Verificar que el gráfico de ingresos mensuales se muestra y filtra por año", async ({ page }) => {
  await page.goto("http://localhost:3000/login");
  await page.getByRole("textbox", { name: "Correo electrónico" }).fill("dani@gmail.com");
  await page.getByRole("textbox", { name: "Contraseña" }).fill("IsaacRik@1");
  await page.getByRole("button", { name: "Ingresar" }).click();

  await page.goto("http://localhost:3000/dashboard/reports");

  await expect(page.getByText(/Ingresos mensuales/i)).toBeVisible({ timeout: 10000 });

  const yearInput = page.locator('input[type="number"]').first();
  await expect(yearInput).toBeVisible();

  await yearInput.fill("2025");
  await page.getByRole("button", { name: "Aplicar" }).last().click();

  await expect(
    page.getByText(/No hay datos para mostrar/i).or(page.locator(".recharts-responsive-container"))
  ).toBeVisible({ timeout: 15000 });
});
