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
    cucumberReporter('html', { outputFile: 'berichte/cucumber.html' }),
  ],
  use: { baseURL: adresse, locale: 'de-DE', actionTimeout: 5_000, trace: 'on' },
  projects: [
    {
      ...defineBddProject({
        name: 'abnahme',
        features: 'features/*.feature',
        steps: 'tests/abnahme/*.ts',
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
      command: 'npm start',
      url: adresse,
      reuseExistingServer: !process.env.CI,
      env: { ANTRAEGE_DATEI: 'test-results/antraege.jsonl' },
    },
  ],
});
