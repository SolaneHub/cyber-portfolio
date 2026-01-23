// @ts-check
import withNuxt from './.nuxt/eslint.config.mjs'
import piniaPlugin from 'eslint-plugin-pinia'
import tailwindPlugin from 'eslint-plugin-tailwindcss'

export default withNuxt(
  // 1. Configurazione PINIA
  {
    plugins: { pinia: piniaPlugin },
    rules: {
      'pinia/prefer-single-store-per-file': 'error',
      'pinia/prefer-use-store-naming-convention': ['error', { storeSuffix: 'Store' }],
      'pinia/no-return-global-properties': 'error',
      'pinia/no-store-to-refs-in-store': 'error',
    },
  },

  // 2. Configurazione GSAP & LENIS (Stile)
  {
    rules: {
      '@stylistic/newline-per-chained-call': ['error', { ignoreChainWithDepth: 4 }],
      '@stylistic/no-multi-spaces': 'off',
      '@stylistic/object-curly-newline': ['error', { multiline: true, consistent: true }],
    },
  },

  // 3. Configurazione VUE / NUXT / JS Generica
  {
    // Aggiunto ts e js per applicare le regole anche a store e composables
    files: ['**/*.vue', '**/*.ts', '**/*.js'],
    rules: {
      '@typescript-eslint/no-explicit-any': 'warn',

      // Regole VUE
      'vue/no-ref-as-operand': 'error',
      'vue/block-order': ['error', { order: ['script', 'template', 'style'] }],
      'vue/multi-word-component-names': 'off',
      'vue/no-restricted-static-attribute': ['error', 'id'],
      'camelcase': 'off',
      '@typescript-eslint/naming-convention': 'off',
    },
  },

  // 4. Configurazione TAILWINDCSS (Recommended)
  ...tailwindPlugin.configs['flat/recommended'],

  // 5. Override regole Tailwind
  {
    rules: {
      'tailwindcss/classnames-order': 'warn', // Ti avvisa se l'ordine è sbagliato
      'tailwindcss/no-custom-classname': 'off', // Permette classi custom o dinamiche
    },
  },
)
