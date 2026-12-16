import js from '@eslint/js'
import { defineConfig, globalIgnores } from 'eslint/config'
import globals from 'globals'
import reactHooks from 'eslint-plugin-react-hooks'
import { reactRefresh } from 'eslint-plugin-react-refresh'
import tseslint from 'typescript-eslint'

// eslint-plugin-react-hooks v7 ajoute au preset `recommended` les règles issues du
// React Compiler (set-state-in-effect, immutability, purity, ...). Elles signalent du code
// existant qui demande un refactoring dédié : on les garde visibles en `warn` pour ne pas
// bloquer le lint, seules `rules-of-hooks` reste en `error` (comme avant la mise à jour).
const reactHooksRules = Object.fromEntries(
  Object.entries(reactHooks.configs.recommended.rules).map(([rule, level]) => [
    rule,
    rule === 'react-hooks/rules-of-hooks' ? level : 'warn',
  ]),
)

export default defineConfig(
  globalIgnores(['dist']),
  {
    extends: [js.configs.recommended, tseslint.configs.recommended],
    files: ['**/*.{ts,tsx}'],
    languageOptions: {
      ecmaVersion: 2020,
      globals: globals.browser,
    },
    plugins: {
      'react-hooks': reactHooks,
      'react-refresh': reactRefresh.plugin,
    },
    rules: {
      ...reactHooksRules,
      'react-refresh/only-export-components': [
        'warn',
        { allowConstantExport: true },
      ],
    },
  },
)
