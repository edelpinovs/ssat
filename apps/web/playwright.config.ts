import { defineConfig, devices } from '@playwright/test';

const puerto = 4173;
const enCI = !!process.env.CI;

// Las pruebas e2e corren contra el build de producción servido con `vite preview`.
// No usan datos ni servicios reales: el portal solo muestra contenido estático ficticio.
export default defineConfig({
  testDir: './e2e',
  fullyParallel: true,
  forbidOnly: enCI,
  retries: enCI ? 2 : 0,
  reporter: enCI ? [['github'], ['html', { open: 'never' }]] : 'list',
  use: {
    baseURL: `http://localhost:${puerto}`,
    trace: 'on-first-retry',
  },
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
    { name: 'movil', use: { ...devices['Pixel 7'] } },
  ],
  webServer: {
    command: `pnpm build && pnpm preview --port ${puerto} --strictPort`,
    url: `http://localhost:${puerto}`,
    reuseExistingServer: !enCI,
    timeout: 120_000,
  },
});
