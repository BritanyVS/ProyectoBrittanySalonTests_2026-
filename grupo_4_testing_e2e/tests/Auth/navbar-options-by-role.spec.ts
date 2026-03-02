import { test, expect } from "@playwright/test";

async function doLogin(page: any, email: string, password: string) {
  await page.goto("http://localhost:3000/login");
  await page.getByPlaceholder("Correo electrónico").fill(email);
  await page.getByPlaceholder("Contraseña").fill(password);
  await page.getByRole("button", { name: /^Ingresar$/i }).click();

  await expect(page).toHaveURL(/\/dashboard$/i);
}

test.describe("UI - Navbar muestra opciones según rol", () => {
  test("CLIENT: muestra Citas, Pagos y 'Agenda tu Cita' (y oculta módulos de empleado)", async ({ page }) => {
    await doLogin(page, "isaac@gmail.com", "IsaacRik@1");

    // visibles para CLIENT
    await expect(page.getByRole("link", { name: /^Citas$/i })).toBeVisible();
    await expect(page.getByRole("link", { name: /^Pagos$/i })).toBeVisible();
    await expect(page.getByRole("link", { name: /agenda tu cita/i })).toBeVisible();

    // NO visibles para CLIENT 
    await expect(page.getByRole("link", { name: /^Clientes$/i })).toHaveCount(0);
    await expect(page.getByRole("link", { name: /^Servicios$/i })).toHaveCount(0);
    await expect(page.getByRole("link", { name: /^Productos$/i })).toHaveCount(0);
    await expect(page.getByRole("link", { name: /^Inventario$/i })).toHaveCount(0);
    await expect(page.getByRole("link", { name: /^Empleados$/i })).toHaveCount(0);
    await expect(page.getByRole("link", { name: /^Reportes$/i })).toHaveCount(0);
  });

  test("EMPLOYEE: muestra módulos de gestión (y oculta 'Agenda tu Cita')", async ({ page }) => {
    await doLogin(page, "danielcheves30@gmail.com", "IsaacRik@1");

    // visibles para EMPLOYEE
    await expect(page.getByRole("link", { name: /^Citas$/i })).toBeVisible();
    await expect(page.getByRole("link", { name: /^Clientes$/i })).toBeVisible();
    await expect(page.getByRole("link", { name: /^Servicios$/i })).toBeVisible();
    await expect(page.getByRole("link", { name: /^Productos$/i })).toBeVisible();
    await expect(page.getByRole("link", { name: /^Inventario$/i })).toBeVisible();
    await expect(page.getByRole("link", { name: /^Empleados$/i })).toBeVisible();
    await expect(page.getByRole("link", { name: /^Pagos$/i })).toBeVisible();
    await expect(page.getByRole("link", { name: /^Reportes$/i })).toBeVisible();

    // NO visible para EMPLOYEE
    await expect(page.getByRole("link", { name: /agenda tu cita/i })).toHaveCount(0);
  });
});