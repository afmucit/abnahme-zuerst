import { defineConfig, devices } from '@playwright/test';
import { cucumberReporter, defineBddProject } from 'playwright-bdd';

const adresse = 'http://localhost:3210';

export default defineConfig({
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  reporter: [
    ['list'],
    ['html', { outputFolder: 'berichte/playwright', open: 'never' }],
    ['json', { outputFile: 'berichte/playwright.json' }],
    cucumberReporter('html', { outputFile: 'berichte/cucumber.html', skipAttachments: true }),
  ],
  use: { baseURL: adresse, locale: 'de-DE', actionTimeout: 5_000, trace: 'on' },
  projects: [
    {
      ...defineBddProject({
        name: 'abnahme',
        features: 'features/*.feature',
        steps: 'tests/abnahme/*.ts',
        examplesTitleFormat: 'Beispiel <_index_>',
        sourceMaps: true, // Der Bericht verweist auf die Feature-Datei, nicht auf den erzeugten Code.
      }),
      use: devices['Desktop Chrome'],
    },
    { name: 'system', testDir: 'tests/system', use: devices['Desktop Chrome'] },
    { name: 'system-firefox', testDir: 'tests/system', use: devices['Desktop Firefox'] },
    { name: 'system-webkit', testDir: 'tests/system', use: devices['Desktop Safari'] },
    {
      name: 'systemintegration',
      testDir: 'tests/systemintegration',
      use: devices['Desktop Chrome'],
    },
  ],
  webServer: [
    { command: 'npm run stub', port: 4010, reuseExistingServer: !process.env.CI },
    {
      command: 'npm run build && npm start', // immer der aktuelle Stand, nie ein alter Build
      url: adresse,
      reuseExistingServer: !process.env.CI,
      env: { ANTRAEGE_DATEI: 'test-results/antraege.jsonl' },
    },
  ],
});
