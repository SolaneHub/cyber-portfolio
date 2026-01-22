// @ts-check
import withNuxt from './.nuxt/eslint.config.mjs'
import piniaPlugin from 'eslint-plugin-pinia'

export default withNuxt(
  // 1. Configurazione PINIA (Aggiungi il plugin manualmente)
  {
    plugins: { pinia: piniaPlugin },
    rules: {
      'pinia/prefer-single-store-per-file': 'error',
      'pinia/prefer-use-store-naming-convention': ['error', { storeSuffix: 'Store' }],
      'pinia/no-return-global-properties': 'error',
      'pinia/no-store-to-refs-in-store': 'error', // Evita perdita di reattività interna
    },
  },

  // 2. Configurazione GSAP & LENIS (Stylistic e Best Practices)
  {
    rules: {
      // Permette catene lunghe (es. tl.to(...).to(...).play()) senza andare a capo forzatamente
      '@stylistic/newline-per-chained-call': ['error', { ignoreChainWithDepth: 4 }],

      // Permette di allineare visivamente le proprietà nelle timeline GSAP
      // Esempio: .to(el, { x: 100,  duration: 1 })
      //          .to(el, { y: 200,  duration: 1 })
      '@stylistic/no-multi-spaces': 'off',

      // GSAP usa molti oggetti anonimi nelle config, rilassiamo le regole sulle graffe
      '@stylistic/object-curly-newline': ['error', { multiline: true, consistent: true }],
    },
  },

  // 3. Configurazione VUE / NUXT Specifiche
  {
    files: ['**/*.vue'],
    rules: {

      // Aggiungi nel blocco rules se usi TS
      '@typescript-eslint/no-explicit-any': 'warn', // Usa warn invece di error per i contesti GSAP complessi
      // Fondamentale per Lenis/GSAP: evita di passare ref non unwrap
      'vue/no-ref-as-operand': 'error',

      // Ordine standard: Script (logica) -> Template (vista) -> Style (animazione)
      'vue/block-order': ['error', { order: ['script', 'template', 'style'] }],

      // In Nuxt i nomi composti per le pagine (es. index.vue) sono OK
      'vue/multi-word-component-names': 'off',

      // Evita selettori ID nei CSS (meglio classi per GSAP, gli ID sono unici e rischiosi)
      'vue/no-restricted-static-attribute': ['error', 'id'],
    },
  },
)
