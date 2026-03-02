import { test, expect } from "@playwright/test";

test("Protección por rol: CLIENT no debe acceder a ruta de EMPLOYEE", async ({ page }) => {
  // ---------- LOGIN COMO CLIENT ----------
  await page.goto("http://localhost:3000/login");

 const email = "isaac@gmail.com";
 const password = "IsaacRik@1";

  await page.getByRole("textbox", { name: "Correo electrónico" }).fill(email);
  await page.getByRole("textbox", { name: "Contraseña" }).fill(password);
  await page.getByRole("button", { name: "Ingresar" }).click();

  // INTENTAR ENTRAR A RUTA SOLO EMPLOYEE 
  const employeeOnlyUrl = "http://localhost:3000/appointment/list/employee";
  await page.goto(employeeOnlyUrl);

  // VALIDACIÓN (acepta redirección o mensaje de acceso denegado)
  const deniedMsg = page.getByText(/acceso denegado|no autorizado|forbidden/i);
  const stillInEmployeeRoute = page.url().includes("/appointment/list/employee");

  if (stillInEmployeeRoute) {
    // Si se quedó ahí, entonces debe existir un mensaje claro de denegación
    await expect(deniedMsg).toBeVisible();
  } else {
    // Si no se quedó ahí, asumimos redirección (dashboard o login, lo que ustedes hayan definido)
    await expect(page).not.toHaveURL(/\/appointment\/list\/employee/i);
    await expect(page).toHaveURL(/\/dashboard|\/login/i);
  }

  // Comentario: esta prueba cubre que NO basta estar logueado; el rol importa para acceder al módulo.
});