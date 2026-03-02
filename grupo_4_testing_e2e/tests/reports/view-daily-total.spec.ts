import { test, expect } from "@playwright/test";

test("TC-REP-005: Verificar que el total de pagos del día se muestra correctamente", async ({ page }) => {
  await page.goto("http://localhost:3000/login");
  await page.getByRole("textbox", { name: "Correo electrónico" }).fill("dani@gmail.com");
  await page.getByRole("textbox", { name: "Contraseña" }).fill("IsaacRik@1");
  await page.getByRole("button", { name: "Ingresar" }).click();

  await page.goto("http://localhost:3000/dashboard/reports");

  await expect(page.getByText(/Total de pagos/i)).toBeVisible({ timeout: 10000 });
  await expect(page.getByText(/Total del día/i)).toBeVisible({ timeout: 10000 });

  // Verificar que se muestran los botones de filtro del card de total diario
  const applyBtns = page.getByRole("button", { name: "Aplicar" });
  await expect(applyBtns.nth(1)).toBeVisible();

  const todayBtns = page.getByRole("button", { name: "Hoy" });
  await expect(todayBtns.nth(1)).toBeVisible();
});
