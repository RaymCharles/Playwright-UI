# Démo du mode UI de Playwright : fiche de présentation

Durée : environ 15 minutes, plus les questions. Tout tourne en local, sans Internet.

**Le fil rouge :** une boutique de café a deux tests rouges. Dans un cas c'est le test qui a tort, dans l'autre c'est la boutique. Le public mène l'enquête avec vous.

## Avant de commencer

Une seule fois, avec une connexion Internet :

```
npm install
npx playwright install chromium
```

Dix minutes avant, dans cet ordre :

```
npm run reset
npm run ci
npm run ui
```

- `reset` remet les deux pannes en place.
- `ci` prépare le rapport montré à la fin. Les 4 échecs affichés sont voulus : 2 cas, sur 2 formats d'écran.
- `ui` ouvre le mode UI et démarre la boutique.

Puis :

- Agrandir la fenêtre et élargir la colonne de gauche, sinon les noms des tests sont coupés.
- Ouvrir ce dossier dans l'éditeur, avec `tests/03-a-reparer.spec.ts` et `app/app.js` prêts.
- Ouvrir http://localhost:4300 dans un navigateur.

## Déroulé

### 1. La boutique (1 min)

**Faire :** dans le navigateur, ajouter deux cafés, montrer le panier et le total.

**Dire :** « Vérifier ce parcours à la main à chaque livraison, c'est long. Un test fait les mêmes gestes à notre place, dans un vrai navigateur. »

### 2. Un test qui passe (4 min)

**Faire :**

1. Dans le mode UI, lancer « un client commande deux cafés » (triangle à côté du nom).
2. Survoler la frise en haut : le film du test défile.
3. Dans Actions, déplier « Remplir le panier » et cliquer le deuxième « Click ». Le point rouge montre où Playwright a cliqué.
4. Passer de « Before » à « After » : le panier se remplit.
5. Montrer l'onglet Source : la ligne de code correspondante est surlignée.

**Dire :** « Rien n'est une vidéo : chaque étape est une copie de la page, que l'on peut inspecter. »

**Pour les plus techniques :** le premier clic dure presque une seconde, parce que le serveur met 600 ms à répondre. Le test ne contient aucune pause : Playwright attend que le bouton existe.

### 3. Cas 1 : le test a tort (4 min)

**Faire :**

1. Lancer « cas 1 : commander un café ». Il échoue au bout de 5 secondes.
2. Cliquer l'action en rouge, puis demander au public : « Que cherche le test ? Que voit-on sur la page ? »
3. Cliquer la cible (en haut à gauche de la page), puis le bouton « Passer commande ». L'onglet Locator donne le bon code.
4. Activer l'œil à côté du test.
5. Dans `tests/03-a-reparer.spec.ts`, ligne 10, remplacer `Valider le panier` par `Passer commande`, puis enregistrer.

**Résultat :** le test repart seul et passe au vert.

**Dire :** « Le bouton a changé de nom, la boutique marche. C'est le test qu'il fallait mettre à jour. »

### 4. Cas 2 : la boutique a tort (4 min)

**Faire :**

1. Lancer « cas 2 : le code BIENVENUE10 retire 10 % ». Attendu 21,60 €, obtenu 24,00 €.
2. Montrer « Code inconnu » sous le champ promo.
3. Ouvrir l'onglet Network et cliquer la ligne rouge `promo`, puis Payload : le code est parti en minuscules.
4. Dans `app/app.js`, ligne 79, remplacer `toLowerCase` par `toUpperCase`, puis enregistrer.
5. Relancer le test **à la main** : l'œil surveille les tests, pas la boutique.

**Dire :** « Ici, modifier le test pour qu'il passe aurait caché un vrai bug : nos clients n'avaient pas leur remise. »

### 5. Et quand l'échec arrive ailleurs ? (2 min)

**Faire :** dans un deuxième terminal, lancer `npm run rapport`. Ouvrir un « cas 2 », puis sa trace.

**Dire :** « Ce rapport a été produit avant la démo, sans interface, comme sur un serveur d'intégration continue. On y retrouve les mêmes panneaux : l'enquête se mène de la même façon, après coup. »

### À retenir, pour conclure

1. Un test se regarde comme un film, étape par étape.
2. Un test rouge ne dit pas qui a tort. Le mode UI aide à trancher.
3. Une commande suffit : `npx playwright test --ui`.

## Si quelque chose se passe mal

| Problème | Solution |
| --- | --- |
| Le mode UI ne s'ouvre pas | `npm run rapport` : les deux cas s'y expliquent avec les mêmes panneaux |
| La boutique ne répond pas | `npm run app` dans un autre terminal, puis relancer le test |
| Le port 4300 est occupé | Fermer l'ancien terminal de la boutique ou du mode UI |
| Une correction a mal tourné | `npm run reset`, puis relancer le test |
| Des tests semblent manquer | Ouvrir le filtre « Projects » et vider le champ de recherche |

## Questions probables

- **Faut-il savoir coder ?** Pour écrire et corriger des tests, oui, un peu. Pour lire un résultat en mode UI, non.
- **Quels navigateurs ?** Chromium, Firefox et WebKit (le moteur de Safari). La démo n'utilise que Chromium, en format ordinateur et mobile.
- **Est-ce que cela remplace les tests manuels ?** Non. Cela automatise les parcours répétitifs et laisse du temps pour explorer.
- **Peut-on l'utiliser en Python, Java ou .NET ?** Playwright, oui. Le mode UI n'est documenté que pour JavaScript et TypeScript, mais la visionneuse de trace existe partout.
- **Et l'IA ?** L'onglet Errors a un bouton « Copy prompt », qui copie l'erreur et son contexte pour un assistant.

## Contenu du dossier

| Élément | Rôle |
| --- | --- |
| `app/`, `server.mjs` | La boutique fictive |
| `tests/` | Quatre tests qui passent, deux à réparer |
| `playwright.config.ts` | Réglages de la démo |
| `playwright.ci.config.ts` | Réglages de `npm run ci` : rapport HTML et traces |
| `etat-initial/`, `scripts/reset.mjs` | Remise en place des deux pannes |
