import { test, expect } from "@playwright/test";

test("TC-REP-004: Filtrar pagos del día por una fecha específica", async ({ page }) => {
  await page.goto("http://localhost:3000/login");
  await page.getByRole("textbox", { name: "Correo electrónico" }).fill("dani@gmail.com");
  await page.getByRole("textbox", { name: "Contraseña" }).fill("IsaacRik@1");
  await page.getByRole("button", { name: "Ingresar" }).click();

  await page.goto("http://localhost:3000/dashboard/reports");

  await expect(page.getByText(/Pagos del día/i)).toBeVisible({ timeout: 10000 });

  const dateInput = page.locator('input[type="date"]').first();
  await dateInput.fill("2026-01-15");

  const applyBtn = page.getByRole("button", { name: "Aplicar" }).first();
  await applyBtn.click();

  await expect(
    page.locator("table").or(page.getByText(/No hay pagos para esa fecha/i))
  ).toBeVisible({ timeout: 15000 });
});
