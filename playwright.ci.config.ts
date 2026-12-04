import { defineConfig } from '@playwright/test';
import base from './playwright.config.ts';

// Simule une exécution en intégration continue : pas d'interface, un rapport HTML,
// et la trace de chaque test en échec. Le dossier est séparé car le mode UI
// réécrit le rapport HTML par défaut à chaque exécution.
export default defineConfig(base, {
  outputDir: './test-results-ci',
  reporter: [['list'], ['html', { open: 'never', outputFolder: 'rapport-ci' }]],
  use: { trace: 'retain-on-failure' },
});
