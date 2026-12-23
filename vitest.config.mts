import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    include: ['tests/komponente/**/*.test.ts'],
    reporters: ['default', ['json', { outputFile: 'berichte/vitest.json' }]],
  },
});
