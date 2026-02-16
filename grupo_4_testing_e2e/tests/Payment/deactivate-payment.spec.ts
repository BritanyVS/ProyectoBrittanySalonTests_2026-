import { test, expect } from "@playwright/test";

test("Desactivar el primer pago desde la lista", async ({ page }) => {
  // LOGIN 
  await page.goto("http://localhost:3000/login");
  await page.getByRole("textbox", { name: "Correo electrónico" }).fill("dani@gmail.com");
  await page.getByRole("textbox", { name: "Contraseña" }).fill("IsaacRik@1");
  await page.getByRole("button", { name: "Ingresar" }).click();

  // IR A PAGOS 
  await page.goto("http://localhost:3000/payment");
  await expect(page.getByRole("heading", { name: "Pagos" })).toBeVisible();

  // PRIMERA FILA 
  const firstRow = page.locator("table tbody tr").first();
  await expect(firstRow).toBeVisible();

  // Sacar paymentId desde el link editar
  const editHref = await firstRow.locator('a.btn-outline-warning').getAttribute("href");
  expect(editHref).toBeTruthy();

  const match = editHref!.match(/\/payment\/update\/(\d+)/);
  expect(match).toBeTruthy();
  const paymentId = match![1];

  // DESACTIVAR 
  await firstRow.locator("button.btn-outline-danger").click();

  // Confirmar
  await page.getByRole("button", { name: /sí,\s*desactivar/i }).click();

  // Si sale OK
  const okBtn = page.getByRole("button", { name: /^OK$/i });
  if (await okBtn.isVisible().catch(() => false)) {
    await okBtn.click();
  }

  
  // Esperar a que ya no exista el link editar de ese paymentId en la tabla
  await expect(page.locator(`a[href="/payment/update/${paymentId}"]`)).toHaveCount(0, {
    timeout: 15000,
  });

  
  await expect(page).toHaveURL(/\/payment$/);
});
