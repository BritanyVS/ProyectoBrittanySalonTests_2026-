import { test, expect } from "@playwright/test";

test("Ver historial de pagos del primer cliente", async ({ page }) => {
  await page.goto("http://localhost:3000/login");
  await page.getByRole("textbox", { name: "Correo electrónico" }).fill("dani@gmail.com");
  await page.getByRole("textbox", { name: "Contraseña" }).fill("IsaacRik@1");
  await page.getByRole("button", { name: "Ingresar" }).click();

  await page.goto("http://localhost:3000/clients");
  await expect(page.getByRole("heading", { name: /clientes activos/i })).toBeVisible();

  const firstRow = page.locator("table tbody tr").first();
  await expect(firstRow).toBeVisible();

  const editHref = await firstRow.locator('a[href^="/clients/update/"]').getAttribute("href");
  expect(editHref).toBeTruthy();

  const match = editHref!.match(/\/clients\/update\/(\d+)/);
  expect(match).toBeTruthy();
  const clientId = match![1];

  const paymentsBtn = firstRow.locator("button.btn-outline-success");
  await expect(paymentsBtn).toBeVisible();
  await paymentsBtn.click();

  
  await expect(page).toHaveURL(new RegExp(`/clients/payments/${clientId}$`));

  
  await expect(page.getByRole("heading", { name: /historial de pagos/i })).toBeVisible();

  
  await expect(
    page.locator('input[placeholder="Buscar por estado, método o monto..."]')
  ).toBeVisible();

  await expect(
    page.locator('select').filter({ hasText: /todos/i })
  ).toBeVisible();

  const table = page.locator("table");
  const emptyMsg = page.getByRole("alert").filter({ hasText: /no hay pagos registrados/i });

  await expect(table.or(emptyMsg)).toBeVisible({ timeout: 15000 });
});
