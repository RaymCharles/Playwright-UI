// Remet les deux pannes de la démo en place.
import { copyFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const racine = join(dirname(fileURLToPath(import.meta.url)), '..');

await copyFile(join(racine, 'etat-initial', 'app.js'), join(racine, 'app', 'app.js'));
await copyFile(
  join(racine, 'etat-initial', '03-a-reparer.spec.ts'),
  join(racine, 'tests', '03-a-reparer.spec.ts'),
);

console.log('Les deux pannes sont de retour. La démo est prête.');
