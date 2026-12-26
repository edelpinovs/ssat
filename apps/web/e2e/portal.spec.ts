import { expect, test } from '@playwright/test';

test.describe('Portal SSAT', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('carga con el título y el saludo del portal', async ({ page }) => {
    await expect(page).toHaveTitle(/SSAT/);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(/Bienvenid@ al Portal del\s*SSAT/);
  });

  test('avisa siempre que es un simulador con datos ficticios', async ({ page }) => {
    const banda = page.getByText(/SIMULADOR ACADÉMICO SSAT/);
    await expect(banda).toBeVisible();
    await expect(banda).toContainText('No es el portal del SAT');
    await expect(banda).toContainText('Todos los datos son ficticios');
  });

  test('lista los seis módulos con su fase', async ({ page }) => {
    const modulos = page.locator('ul.modulos > li');
    await expect(modulos).toHaveCount(6);
    await expect(modulos.first()).toContainText('Inscripción al RFC y obligaciones');
    await expect(modulos.first()).toContainText('Fase 1');
    await expect(modulos.last()).toContainText('CFDI, buzón y expediente');
  });

  test('muestra el pie del centro universitario', async ({ page }) => {
    await expect(page.getByRole('contentinfo')).toContainText('Centro Universitario de los Valles');
  });

  test('no deja errores en la consola', async ({ page }) => {
    const errores: string[] = [];
    page.on('console', (m) => {
      if (m.type() === 'error') errores.push(m.text());
    });
    page.on('pageerror', (e) => errores.push(e.message));
    await page.reload();
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
    expect(errores).toEqual([]);
  });
});
