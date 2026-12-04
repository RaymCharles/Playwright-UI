import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.goto('/');
});

test('le catalogue affiche les quatre cafés', { tag: '@catalogue' }, async ({ page }) => {
  const catalogue = page.getByRole('list', { name: 'Catalogue' });

  // Le serveur met 600 ms à répondre. Aucune pause dans le test : Playwright attend tout seul.
  await expect(catalogue.getByRole('listitem')).toHaveCount(4);
});

test('la recherche filtre les cafés', { tag: '@catalogue' }, async ({ page }) => {
  const catalogue = page.getByRole('list', { name: 'Catalogue' });

  await page.getByRole('searchbox', { name: 'Rechercher' }).fill('noisette');

  await expect(catalogue.getByRole('listitem')).toHaveCount(1);
  await expect(catalogue).toContainText('Brésil Santos');
});
