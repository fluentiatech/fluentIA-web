import { defineConfig } from 'eslint/config';
import astro from 'eslint-plugin-astro';
import tseslint from 'typescript-eslint';

export default defineConfig(
  { ignores: ['dist/', 'dist-local/', '.astro/', '.factory/', '.taste-skill/', 'docs/', 'sources/', 'test-results/', 'playwright-report/'] },
  tseslint.configs.strict,
  astro.configs['flat/recommended'],
);
