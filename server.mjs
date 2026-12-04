// Serveur de la boutique de démo. Aucune dépendance, aucune connexion Internet.
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const PORT = 4300;
const DOSSIER_APP = join(dirname(fileURLToPath(import.meta.url)), 'app');

const PRODUITS = [
  { id: 1, nom: 'Éthiopie Sidamo', notes: 'Jasmin, agrumes', prix: 12.5 },
  { id: 2, nom: 'Colombie Huila', notes: 'Caramel, pomme rouge', prix: 11.5 },
  { id: 3, nom: 'Brésil Santos', notes: 'Noisette, chocolat', prix: 9.5 },
  { id: 4, nom: 'Décaféiné Pérou', notes: 'Cacao, miel', prix: 10 },
];

// Les codes promo sont enregistrés en MAJUSCULES.
const CODES_PROMO = { BIENVENUE10: 10 };

const FICHIERS = {
  '/': ['index.html', 'text/html; charset=utf-8'],
  '/app.js': ['app.js', 'text/javascript; charset=utf-8'],
  '/style.css': ['style.css', 'text/css; charset=utf-8'],
};

const pause = (ms) => new Promise((ok) => setTimeout(ok, ms));

async function lireJson(req) {
  let corps = '';
  for await (const morceau of req) corps += morceau;
  return JSON.parse(corps || '{}');
}

function repondreJson(res, statut, donnees) {
  res.writeHead(statut, { 'Content-Type': 'application/json; charset=utf-8' });
  res.end(JSON.stringify(donnees));
}

const serveur = createServer(async (req, res) => {
  const { pathname } = new URL(req.url, `http://localhost:${PORT}`);
  const route = `${req.method} ${pathname}`;

  try {
    if (route === 'GET /api/produits') {
      await pause(600); // Lenteur volontaire : montre l'attente automatique de Playwright.
      return repondreJson(res, 200, PRODUITS);
    }

    if (route === 'POST /api/promo') {
      const { code } = await lireJson(req);
      const remise = CODES_PROMO[code];
      return remise
        ? repondreJson(res, 200, { code, remise })
        : repondreJson(res, 404, { erreur: 'Code inconnu', codeRecu: code });
    }

    if (route === 'POST /api/commande') {
      await lireJson(req);
      await pause(300);
      return repondreJson(res, 201, { numero: 'CMD-1042' });
    }

    const fichier = req.method === 'GET' && FICHIERS[pathname];
    if (fichier) {
      const contenu = await readFile(join(DOSSIER_APP, fichier[0]));
      res.writeHead(200, { 'Content-Type': fichier[1], 'Cache-Control': 'no-store' });
      return res.end(contenu);
    }

    res.writeHead(404).end();
  } catch (erreur) {
    repondreJson(res, 500, { erreur: String(erreur) });
  }
});

serveur.listen(PORT, () => console.log(`Boutique prête : http://localhost:${PORT}`));
