import js from '@eslint/js';
import astro from 'eslint-plugin-astro';
import { defineConfig } from 'eslint/config';
import globals from 'globals';
import ts from 'typescript-eslint';

export default defineConfig(
  { ignores: ['dist/', '.astro/', 'node_modules/', 'public/'] },
  js.configs.recommended,
  ts.configs.recommended,
  astro.configs.recommended,
  {
    languageOptions: { globals: { ...globals.browser, ...globals.node } },
    // localStorage बंद हो तो चुपचाप आगे बढ़ना जानबूझकर है
    rules: { 'no-empty': ['error', { allowEmptyCatch: true }] },
  },
  {
    // apply और success पुरानी site से जैसे के तैसे आए हैं, Tracking में Google और Meta के अपने snippet हैं:
    // इनमें सिर्फ़ लिखने के ढंग वाले नियम बंद हैं, असली गलतियाँ फिर भी पकड़ी जाती हैं
    files: ['src/pages/{apply,success}.astro', 'src/pages/{apply,success}.astro/*', 'src/components/Tracking.astro', 'src/components/Tracking.astro/*'],
    rules: {
      'no-var': 'off',
      'prefer-const': 'off',
      'prefer-rest-params': 'off',
      'prefer-spread': 'off',
      '@typescript-eslint/no-unused-expressions': 'off',
      '@typescript-eslint/no-unused-vars': ['error', { varsIgnorePattern: '^openBookingModal$' }], // onclick="" से चलता है
    },
  },
);
