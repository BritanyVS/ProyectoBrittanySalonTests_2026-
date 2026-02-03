import { test, expect } from '@playwright/test';

test('Permite ver los detalles de un cliente en el modal', async ({ page }) => {
  await page.goto('http://localhost:3000/clients');
  
  const firstClientRow = page.locator('table tbody tr').first();
  await firstClientRow.locator('button.btn-outline-info').first().click();
  
  await expect(page.locator('.modal-title')).toContainText('Detalles del Cliente', { timeout: 5000 });
  
  await expect(page.locator('.modal-body')).toContainText(/email|teléfono|saldo/i);
});
