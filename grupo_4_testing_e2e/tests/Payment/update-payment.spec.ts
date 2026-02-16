import { test, expect } from "@playwright/test";

function todayYYYYMMDD() {
  const d = new Date();
  const yyyy = d.getFullYear();
  const mm = String(d.getMonth() + 1).padStart(2, "0");
  const dd = String(d.getDate()).padStart(2, "0");
  return `${yyyy}-${mm}-${dd}`;
}

test("Editar el primer pago: cambiar método y fecha (hoy)", async ({ page }) => {
  await page.goto("http://localhost:3000/login");
  await page.getByRole("textbox", { name: "Correo electrónico" }).fill("dani@gmail.com");
  await page.getByRole("textbox", { name: "Contraseña" }).fill("IsaacRik@1");
  await page.getByRole("button", { name: "Ingresar" }).click();

  await page.goto("http://localhost:3000/payment");
  await expect(page.getByRole("heading", { name: "Pagos" })).toBeVisible();

  const firstRow = page.locator("table tbody tr").first();
  await expect(firstRow).toBeVisible();
  await firstRow.locator('a.btn-outline-warning').click();

  await expect(page).toHaveURL(/\/payment\/update\/\d+/);

  const methodSelect = page.locator('select[name="paymentMethod"]');
  await expect(methodSelect).toBeVisible({ timeout: 10000 });

  const currentMethod = await methodSelect.inputValue();
  const nextMethod = currentMethod === "SINPE" ? "Efectivo" : "SINPE";
  await methodSelect.selectOption(nextMethod);

  const dateInput = page.locator('input[name="paymentDate"]');
  await expect(dateInput).toBeVisible({ timeout: 10000 });
  await dateInput.fill(todayYYYYMMDD());

  await page.getByRole("button", { name: /^Registrar Pago$/i }).click();

  
  const okBtn = page.getByRole("button", { name: /^OK$/i });
  if (await okBtn.isVisible().catch(() => false)) {
    await okBtn.click();
  }

  
  await expect(page).toHaveURL(/\/payment$/);
});
