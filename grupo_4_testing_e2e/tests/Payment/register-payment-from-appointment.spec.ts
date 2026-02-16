import { test, expect } from "@playwright/test";

test("Registrar pago completo desde la primera cita Confirmada (usando filtro)", async ({ page }) => {
 
  await page.goto("http://localhost:3000/login");
  await page.getByRole("textbox", { name: "Correo electrónico" }).fill("dani@gmail.com");
  await page.getByRole("textbox", { name: "Contraseña" }).fill("IsaacRik@1");
  await page.getByRole("button", { name: "Ingresar" }).click();

 
  await page.goto("http://localhost:3000/appointment/list/employee");
  await expect(page).toHaveURL(/appointment\/list\/employee/i);

  await page.getByRole("combobox").first().selectOption("confirmada");

  await expect(page.getByText(/Resultados del Filtro/i)).toBeVisible({ timeout: 15000 });

  const resultCard = page
    .locator(".row.g-3 .col-md-6.col-lg-4")
    .filter({ has: page.locator('button:has-text("Finalizar")') })
    .first();

  await expect(
    resultCard,
    "No hay citas Confirmadas en el filtro (necesitas al menos 1 cita en estado Confirmada)."
  ).toBeVisible({ timeout: 15000 });

  await resultCard.locator('button:has-text("Finalizar")').click();

  const modal = page.locator(".modal-content", { hasText: /finalizar cita/i });
  await expect(modal).toBeVisible({ timeout: 10000 });

  await modal.getByLabel(/pagar completo/i).click();

  await modal.locator('button:has-text("Pagar Completo")').click();

  
  const okBtn = page.locator('button:has-text("OK")').first();
  if (await okBtn.isVisible().catch(() => false)) {
    await okBtn.click();
  }

  await expect(modal).toBeHidden({ timeout: 10000 });
});
