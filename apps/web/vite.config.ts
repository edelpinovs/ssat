import { defineConfig } from 'vite';
import { configDefaults } from 'vitest/config';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  // Las pruebas de e2e/ son de Playwright; Vitest no las debe recoger.
  test: { exclude: [...configDefaults.exclude, 'e2e/**'] },
});
