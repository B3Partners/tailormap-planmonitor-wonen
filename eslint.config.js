// @ts-check
// Shared rules come from @tailormap-viewer/setup; this file only lists the projects and their own rules.
const { createTailormapEslintConfig } = require('@tailormap-viewer/setup/eslint.config.factory');

module.exports = createTailormapEslintConfig(
  {
    rootDir: __dirname,
    ignores: [
      'projects/app/src/environments/environment*.ts',
    ],
    projects: [
      { dir: 'projects/app', tsconfigs: ['tsconfig.app.json', 'tsconfig.spec.json'] },
      {
        dir: 'projects/planmonitor-wonen',
        tsconfigs: ['tsconfig.lib.json', 'tsconfig.spec.json'],
        // Allows importing from the admin, for its admin pages
        importsRuleArgs: ['@b3p/planmonitor-wonen', false, true],
        rules: {
          '@angular-eslint/component-selector': ['error', { type: 'element', prefix: 'lib', style: 'kebab-case' }],
          // Properties follow the field names of the Planmonitor Wonen API
          '@typescript-eslint/naming-convention': [
            'error',
            { selector: 'variable', format: ['camelCase', 'UPPER_CASE'] },
            { selector: ['objectLiteralProperty', 'classProperty'], format: null, leadingUnderscore: 'allowSingleOrDouble' },
          ],
        },
      },
    ],
  },
  {
    // Workspace-root TypeScript files (e.g. test-setup.ts) that don't belong to a project.
    files: ['*.ts'],
    languageOptions: {
      parserOptions: {
        project: ['tsconfig.json'],
        tsconfigRootDir: __dirname,
      },
    },
  },
);
