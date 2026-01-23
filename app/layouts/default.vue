<script setup>
import Lenis from 'lenis'
import { onMounted, onBeforeUnmount, watch } from 'vue'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'
import { useUiStore } from '~/stores/ui'

const uiStore = useUiStore()

// Registriamo il plugin di GSAP
gsap.registerPlugin(ScrollTrigger)

onMounted(() => {
  const scrollContainer = document.getElementById('main-content')
  if (!scrollContainer) return

  // 1. Inizializza Lenis sullo specifico container
  const lenis = new Lenis({
    wrapper: scrollContainer,
    content: scrollContainer,
    duration: 0.8,
    easing: t => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    infinite: false,
  })

  // 2. Sincronizza Lenis con GSAP ScrollTrigger
  lenis.on('scroll', () => {
    ScrollTrigger.update()
  })

  // 3. Configura ScrollTrigger per usare il container come scroller predefinito
  ScrollTrigger.defaults({
    scroller: scrollContainer,
  })

  // 4. Aggiungi Lenis al loop di animazione di GSAP
  function update(time) {
    lenis.raf(time * 1000)
  }

  gsap.ticker.add(update)
  gsap.ticker.lagSmoothing(0)

  window.lenis = lenis
  window.lenisUpdate = update

  // Stop scroll if we are in hacking phase
  if (!uiStore.isHome()) {
    lenis.stop()
  }

  // Watch for phase changes to start lenis
  watch(() => uiStore.currentPhase, (newPhase) => {
    if (newPhase === 'HOME') {
      lenis.start()
    }
    else {
      lenis.stop()
    }
  })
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
  <div class="relative h-screen w-full overflow-hidden bg-cyber-black font-cyber text-white selection:bg-cyber-yellow selection:text-cyber-black">
    <!-- Overlays & Effects (Fixed) -->
    <div class="pointer-events-none fixed inset-0 z-[9998] bg-noise opacity-5" />
    <div class="bg-scanlines pointer-events-none fixed inset-0 z-[9997] opacity-[0.03]" />
    <div class="bg-radial-vignette pointer-events-none fixed inset-0 z-[9996] opacity-30" />

    <CoreTheCursor />

    <!-- Navbar (Fixed above everything) -->
    <aside
      v-if="uiStore.isHome()"
      class="bg-cyber-black/50 fixed left-0 top-0 z-[100] hidden h-full w-[12%] backdrop-blur-md lg:block"
    >
      <CoreSideNavigation :active-section="uiStore.activeSection.toLowerCase()" />
    </aside>

    <!-- Main Content (Full Width) -->
    <main
      :id="'main-content'"
      class="custom-scrollbar relative size-full overflow-y-auto overflow-x-hidden"
    >
      <slot />
    </main>
  </div>
</template>

<style>
.bg-scanlines {
  background: linear-gradient(
    to bottom,
    transparent,
    transparent 50%,
    rgb(0 0 0 / 50%) 50%,
    rgb(0 0 0 / 50%)
  );
  background-size: 100% 4px;
}

.bg-radial-vignette {
  background: radial-gradient(circle, transparent 50%, black 100%);
}

body {
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  margin: 0;
  overflow: hidden; /* Prevent body scroll, use main-content only */
  padding: 0;
}

/* Custom Scrollbar for Cyberpunk feel */
.custom-scrollbar::-webkit-scrollbar {
  width: 4px;
}

.custom-scrollbar::-webkit-scrollbar-track {
  background: #000;
}

.custom-scrollbar::-webkit-scrollbar-thumb {
  background: #FCEE0A;
}
</style>
