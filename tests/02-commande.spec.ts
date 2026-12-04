import { test, expect } from '@playwright/test';

test('un client commande deux cafés', { tag: '@commande' }, async ({ page }) => {
  await test.step('Ouvrir la boutique', async () => {
    await page.goto('/');
  });

  await test.step('Remplir le panier', async () => {
    await page.getByRole('button', { name: 'Ajouter Éthiopie Sidamo' }).click();
    await page.getByRole('button', { name: 'Ajouter Colombie Huila' }).click();
    await expect(page.getByTestId('total')).toHaveText('24,00 €');
  });

  await test.step('Passer la commande', async () => {
    await page.getByLabel('Adresse e-mail').fill('camille@example.com');
    await page.getByRole('button', { name: 'Passer commande' }).click();
  });

  await test.step('Vérifier la confirmation', async () => {
    await expect(page.getByRole('heading', { name: 'Merci pour votre commande !' })).toBeVisible();
    await expect(page.getByText('CMD-1042')).toBeVisible();
  });
});

test('retirer le dernier article vide le panier', { tag: '@commande' }, async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Ajouter Brésil Santos' }).click();
  await page.getByRole('button', { name: 'Retirer Brésil Santos' }).click();

  await expect(page.getByText('Votre panier est vide.')).toBeVisible();
});
