import { test, expect } from "@playwright/test";

test("Registrar abono del 50% desde la primera cita Confirmada", async ({ page }) => {
  // LOGIN
  await page.goto("http://localhost:3000/login");
  await page.getByRole("textbox", { name: "Correo electrónico" }).fill("dani@gmail.com");
  await page.getByRole("textbox", { name: "Contraseña" }).fill("IsaacRik@1");
  await page.getByRole("button", { name: "Ingresar" }).click();

  // IR A CITAS 
  await page.goto("http://localhost:3000/appointment/list/employee");
  await expect(page).toHaveURL(/appointment\/list\/employee/i);

  //FILTRO: ESTADO = confirmada 
  await page.getByRole("combobox").first().selectOption("confirmada");
  await expect(page.getByText(/Resultados del Filtro/i)).toBeVisible({ timeout: 15000 });

  // PRIMER RESULTADO CON BOTÓN FINALIZAR 
  const resultCard = page
    .locator(".row.g-3 .col-md-6.col-lg-4")
    .filter({ has: page.locator('button:has-text("Finalizar")') })
    .first();

  await expect(resultCard).toBeVisible({ timeout: 15000 });
  await resultCard.locator('button:has-text("Finalizar")').click();

  
  const modal = page.locator(".modal-content", { hasText: /finalizar cita/i });
  await expect(modal).toBeVisible({ timeout: 10000 });

  // SELECCIONAR "Abonar"
  await modal.getByLabel(/abonar/i).click();

  // LEER TOTAL Y CALCULAR MITAD 
  const totalText = await modal.getByText(/₡\s?[\d\s.,]+/).first().innerText();
  const total = Number(totalText.replace(/[^\d]/g, ""));
  const half = Math.floor(total / 2); 

  // ESCRIBIR MONTO DEL ABONO
  
  const amountInput = modal.locator('input[placeholder="Ingresa el monto"]');
  await expect(amountInput).toBeVisible();
  await amountInput.fill(String(half));

  // ---------- REGISTRAR ABONO ----------
  await modal.getByRole("button", { name: /registrar abono/i }).click();

  // OK (si sale SweetAlert)
  const okBtn = page.locator('button:has-text("OK")').first();
  if (await okBtn.isVisible().catch(() => false)) {
    await okBtn.click();
  }

  await expect(modal).toBeHidden({ timeout: 10000 });
});
