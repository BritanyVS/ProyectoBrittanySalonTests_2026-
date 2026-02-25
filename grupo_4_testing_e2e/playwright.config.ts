/// <reference types="node" />
import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  outputDir: './tests/reviews/test-results',
  reporter: 'html',
  use: {
    baseURL: 'http://localhost:3000',
    headless: true,
    // GRABACIÓN DE VIDEOS Y SCREENSHOTS
    video: 'on', // Graba TODOS los tests
    screenshot: 'only-on-failure', // Captura pantalla solo en fallos
    trace: 'on-first-retry', // Traza detallada en reintentos
  },
});
