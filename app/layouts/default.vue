<script setup>
import Lenis from 'lenis'
import { onMounted, onBeforeUnmount } from 'vue'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'
import { useUiStore } from '~/stores/ui'

const uiStore = useUiStore()

// Registriamo il plugin di GSAP
gsap.registerPlugin(ScrollTrigger)

onMounted(() => {
  // 1. Inizializza Lenis
  const lenis = new Lenis({
    duration: 1.2, // Velocità dello scroll (più alto = più lento/morbido)
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // Curva di inerzia
    infinite: false
  })

  // 2. Sincronizza Lenis con GSAP ScrollTrigger
  lenis.on('scroll', ScrollTrigger.update)

  // 3. Aggiungi Lenis al loop di animazione di GSAP
  function update(time) {
    lenis.raf(time * 1000)
  }
  
  gsap.ticker.add(update)
  gsap.ticker.lagSmoothing(0)
  
  window.lenis = lenis
  window.lenisUpdate = update 
})

onBeforeUnmount(() => {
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
  <div class="bg-cyber-black min-h-screen text-white selection:bg-cyber-yellow selection:text-cyber-black relative font-cyber overflow-x-hidden">
    
    <!-- Overlays & Effects (Fixed) -->
    <div class="fixed inset-0 pointer-events-none z-[9998] opacity-[0.05] noise-bg"/>
    <div class="fixed inset-0 pointer-events-none z-[9997] bg-scanlines opacity-[0.03]"/>
    <div class="fixed inset-0 pointer-events-none z-[9996] bg-radial-vignette opacity-30"/>
    
    <CoreTheCursor />

    <!-- Global Layout Structure -->
    <div class="relative w-full h-full">
      
      <!-- Side Navigation: Floating Overlay -->
      <CoreSideNavigation :active-section="uiStore.activeSection.toLowerCase()" />

      <!-- Main Content Slot: Now Full Width -->
      <main class="w-full">
        <slot />
      </main>

    </div>

  </div>
</template>

<style>
.noise-bg {
  background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E");
}

.bg-scanlines {
  background: linear-gradient(
    to bottom,
    transparent,
    transparent 50%,
    rgba(0, 0, 0, 0.5) 50%,
    rgba(0, 0, 0, 0.5)
  );
  background-size: 100% 4px;
}

.bg-radial-vignette {
  background: radial-gradient(circle, transparent 50%, black 100%);
}

body {
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

/* Helper to prevent scroll when project is open */
.project-overlay-open {
  overflow: hidden !important;
}
</style>