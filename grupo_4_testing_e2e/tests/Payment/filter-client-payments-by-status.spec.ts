import { test, expect } from "@playwright/test";

test("Historial de pagos: filtrar por estado (Todos / Pagado / Abono)", async ({ page }) => {
  // LOGIN 
  await page.goto("http://localhost:3000/login");
  await page.getByRole("textbox", { name: "Correo electrónico" }).fill("dani@gmail.com");
  await page.getByRole("textbox", { name: "Contraseña" }).fill("IsaacRik@1");
  await page.getByRole("button", { name: "Ingresar" }).click();

  // IR A CLIENTES 
  await page.goto("http://localhost:3000/clients");
  await expect(page.getByRole("heading", { name: /clientes activos/i })).toBeVisible();

  // PRIMER CLIENTE -> CLICK BOTÓN VER PAGOS 
  const firstRow = page.locator("table tbody tr").first();
  await expect(firstRow).toBeVisible();

  await firstRow.locator("button.btn-outline-success").click();

  // VALIDAR QUE ESTAMOS EN HISTORIAL 
  await expect(page.getByText(/historial de pagos/i)).toBeVisible();

  // El select de "Filtrar por Estado"
  const statusSelect = page.locator('select').filter({ hasText: /todos|pagado|abono/i }).first();
  await expect(statusSelect).toBeVisible();

  const table = page.locator("table");
  const rows = table.locator("tbody tr");
  const emptyMsg = page.getByRole("alert").filter({ hasText: /no hay pagos registrados/i });

  // Helper: valida que todas las filas tengan el estado esperado (si hay filas)
  const assertAllRowsHaveStatus = async (status: "Pagado" | "Abono") => {
    const count = await rows.count();
    if (count === 0) {
      await expect(emptyMsg).toBeVisible();
      return;
    }
    for (let i = 0; i < count; i++) {
     
      await expect(rows.nth(i).locator("span.badge")).toHaveText(new RegExp(`^${status}$`, "i"));
    }
  };

  // FILTRO: Abono 
  await statusSelect.selectOption({ label: "Abono" });
  await expect(table.or(emptyMsg)).toBeVisible({ timeout: 15000 });
  await assertAllRowsHaveStatus("Abono");

  // FILTRO: Pagado
  await statusSelect.selectOption({ label: "Pagado" });
  await expect(table.or(emptyMsg)).toBeVisible({ timeout: 15000 });
  await assertAllRowsHaveStatus("Pagado");

  // FILTRO: Todos 
  await statusSelect.selectOption({ label: "Todos" });
  await expect(table.or(emptyMsg)).toBeVisible({ timeout: 15000 });

  
  const total = await rows.count();
  if (total > 0) {
    for (let i = 0; i < total; i++) {
      await expect(rows.nth(i).locator("span.badge")).toHaveText(/^(Pagado|Abono)$/i);
    }
  } else {
    await expect(emptyMsg).toBeVisible();
  }
});
