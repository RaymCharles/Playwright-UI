import { test, expect } from '@playwright/test';

test('cas 1 : commander un café', { tag: '@a-reparer' }, async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Ajouter Brésil Santos' }).click();
  await page.getByLabel('Adresse e-mail').fill('camille@example.com');
  await page.getByRole('button', { name: 'Valider le panier' }).click();

  await expect(page.getByRole('heading', { name: 'Merci pour votre commande !' })).toBeVisible();
});

test('cas 2 : le code BIENVENUE10 retire 10 %', { tag: '@a-reparer' }, async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Ajouter Éthiopie Sidamo' }).click();
  await page.getByRole('button', { name: 'Ajouter Colombie Huila' }).click();
  await page.getByLabel('Code promo').fill('BIENVENUE10');
  await page.getByRole('button', { name: 'Appliquer' }).click();

  await expect(page.getByTestId('total')).toHaveText('21,60 €');
});
