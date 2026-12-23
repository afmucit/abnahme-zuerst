import { defineConfig, globalIgnores } from 'eslint/config';
import nextVitals from 'eslint-config-next/core-web-vitals';
import nextTypescript from 'eslint-config-next/typescript';

const kenntNicht = (schicht, ...verboten) => ({
  files: [`src/${schicht}/**`],
  rules: { 'no-restricted-imports': ['error', { patterns: verboten.map((s) => `**/${s}/**`) }] },
});

export default defineConfig([
  globalIgnores([
    '.next/',
    '.features-gen/',
    'berichte/',
    'site/',
    'test-results/',
    'next-env.d.ts',
  ]),
  ...nextVitals,
  ...nextTypescript,

  // Abhängigkeiten zeigen nur nach innen: app → application → infrastructure → domain
  kenntNicht('domain', 'infrastructure', 'application', 'app'),
  kenntNicht('infrastructure', 'application', 'app'),
  kenntNicht('application', 'app'),

  // „use“ ist in Playwright der Rückgabewert einer Fixture, kein React-Hook.
  { files: ['tests/**'], rules: { 'react-hooks/rules-of-hooks': 'off' } },
]);
