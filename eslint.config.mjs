import { defineConfig, globalIgnores } from 'eslint/config';
import nextVitals from 'eslint-config-next/core-web-vitals';
import nextTypescript from 'eslint-config-next/typescript';

export default defineConfig([
  globalIgnores(['.next/**', '.features-gen/**', 'berichte/**', 'next-env.d.ts']),
  ...nextVitals,
  ...nextTypescript,
  // „use“ ist in Playwright der Rückgabewert einer Fixture, kein React-Hook.
  { files: ['tests/**'], rules: { 'react-hooks/rules-of-hooks': 'off' } },
]);
