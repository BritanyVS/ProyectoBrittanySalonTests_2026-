import { test, expect } from '@playwright/test';

test('Filtrar citas por estado', async ({ page }) => {
  await page.goto('http://localhost:3000/appointments');
  await page.selectOption('select.form-select', { label: 'Completada' });
  await expect(page.locator('span.badge.bg-success')).toHaveText(/completada/i, { timeout: 5000 });
});
