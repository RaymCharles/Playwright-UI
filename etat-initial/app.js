const $ = (selecteur) => document.querySelector(selecteur);
const euros = (montant) =>
  new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR' }).format(montant);

let produits = [];
let remise = 0;
const panier = new Map(); // id du produit -> quantité

async function envoyer(url, donnees) {
  const reponse = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(donnees),
  });
  return { ok: reponse.ok, corps: await reponse.json() };
}

function bouton(texte, etiquette, action, classe = '') {
  const element = document.createElement('button');
  element.type = 'button';
  element.textContent = texte;
  element.className = classe;
  element.setAttribute('aria-label', etiquette);
  element.addEventListener('click', action);
  return element;
}

function afficherCatalogue() {
  const filtre = $('#recherche').value.trim().toLowerCase();
  const visibles = produits.filter((p) => `${p.nom} ${p.notes}`.toLowerCase().includes(filtre));

  $('#catalogue').replaceChildren(
    ...visibles.map((produit) => {
      const carte = document.createElement('li');
      carte.innerHTML = `<h3>${produit.nom}</h3><p>${produit.notes}</p><p class="prix">${euros(produit.prix)}</p>`;
      carte.append(
        bouton('Ajouter', `Ajouter ${produit.nom}`, () => {
          panier.set(produit.id, (panier.get(produit.id) ?? 0) + 1);
          afficherPanier();
        }),
      );
      return carte;
    }),
  );
}

function afficherPanier() {
  const lignes = [...panier].map(([id, quantite]) => ({
    ...produits.find((p) => p.id === id),
    quantite,
  }));
  const sousTotal = lignes.reduce((somme, l) => somme + l.prix * l.quantite, 0);

  $('#lignes').replaceChildren(
    ...lignes.map((ligne) => {
      const element = document.createElement('li');
      const texte = document.createElement('span');
      texte.textContent = `${ligne.quantite} × ${ligne.nom}`;
      element.append(
        texte,
        bouton('Retirer', `Retirer ${ligne.nom}`, () => {
          panier.delete(ligne.id);
          afficherPanier();
        }, 'discret'),
      );
      return element;
    }),
  );

  $('#panier-vide').hidden = lignes.length > 0;
  $('#suite').hidden = lignes.length === 0;
  $('[data-testid=total]').textContent = euros(sousTotal * (1 - remise / 100));
}

$('#recherche').addEventListener('input', afficherCatalogue);

$('#form-promo').addEventListener('submit', async (evenement) => {
  evenement.preventDefault();
  const code = $('#code').value.trim().toLowerCase();
  const { ok, corps } = await envoyer('/api/promo', { code });
  remise = ok ? corps.remise : 0;
  $('#message-promo').textContent = ok ? `Remise de ${corps.remise} % appliquée` : corps.erreur;
  afficherPanier();
});

$('#form-commande').addEventListener('submit', async (evenement) => {
  evenement.preventDefault();
  const email = $('#email').value;
  const { corps } = await envoyer('/api/commande', { email, articles: [...panier], remise });
  $('#numero').textContent = corps.numero;
  $('#destinataire').textContent = email;
  $('#panier').hidden = true;
  $('#confirmation').hidden = false;
});

produits = await (await fetch('/api/produits')).json();
$('#chargement').hidden = true;
afficherCatalogue();
