<script setup>
import Lenis from 'lenis'
import { onMounted, onBeforeUnmount } from 'vue'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'

// Registriamo il plugin di GSAP
gsap.registerPlugin(ScrollTrigger)

onMounted(() => {
  // 1. Inizializza Lenis
  const lenis = new Lenis({
    duration: 1.2, // Velocità dello scroll (più alto = più lento/morbido)
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)) // Curva di inerzia
  })

  // 2. Sincronizza Lenis con GSAP ScrollTrigger
  // Questo è FONDAMENTALE: dice a ScrollTrigger di aggiornarsi quando Lenis scrolla
  lenis.on('scroll', ScrollTrigger.update)

  // 3. Aggiungi Lenis al loop di animazione di GSAP
  // Invece di usare requestAnimationFrame nativo, usiamo il ticker di GSAP per performance migliori
  function update(time) {
    lenis.raf(time * 1000)
  }
  
  gsap.ticker.add(update)

  // 4. Disabilita il lag smoothing di GSAP per evitare scatti durante lo scroll
  gsap.ticker.lagSmoothing(0)
  
  // Salviamo l'istanza nel caso serva pulirla
  window.lenis = lenis
  window.lenisUpdate = update // Store for cleanup
})

onBeforeUnmount(() => {
  // Pulizia se cambiamo layout (raro, ma buona pratica)
  if (window.lenis) {
    if (window.lenisUpdate) {
      gsap.ticker.remove(window.lenisUpdate)
      window.lenisUpdate = null
    }
    window.lenis.destroy()
    window.lenis = null
  }
})
</script>

<template>
  <div class="bg-black min-h-screen text-white selection:bg-green-500 selection:text-black">
    <AppPreloader />
    <slot />
  </div>
</template>