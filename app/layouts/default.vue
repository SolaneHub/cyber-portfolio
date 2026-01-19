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
    duration: 1.2,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    infinite: false
  })

  // 2. Sincronizza Lenis con GSAP ScrollTrigger
  lenis.on('scroll', () => {
    ScrollTrigger.update()
  })

  // 3. Configura ScrollTrigger per usare il container come scroller predefinito
  ScrollTrigger.defaults({
    scroller: scrollContainer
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
    } else {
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
  <div class="h-screen w-full flex overflow-hidden bg-cyber-black text-white selection:bg-cyber-yellow selection:text-cyber-black relative font-cyber">
    
    <!-- Overlays & Effects (Fixed) -->
    <div class="fixed inset-0 pointer-events-none z-[9998] opacity-[0.05] noise-bg"/>
    <div class="fixed inset-0 pointer-events-none z-[9997] bg-scanlines opacity-[0.03]"/>
    <div class="fixed inset-0 pointer-events-none z-[9996] bg-radial-vignette opacity-30"/>
    
    <CoreTheCursor />

    <!-- Left Column: Navbar (16% Width) -->
    <aside 
      v-if="uiStore.isHome()" 
      class="hidden lg:block w-[16%] h-full shrink-0 bg-cyber-black/50 backdrop-blur-md relative z-[50]"
    >
      <CoreSideNavigation :active-section="uiStore.activeSection.toLowerCase()" />
    </aside>

    <!-- Right Column: Content (80% Width) -->
    <main 
      id="main-content"
      class="relative h-full overflow-y-auto overflow-x-hidden custom-scrollbar"
      :class="uiStore.isHome() ? 'flex-1 min-w-0' : 'w-full'"
    >
      <slot />
    </main>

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
  margin: 0;
  padding: 0;
  overflow: hidden; /* Prevent body scroll, use main-content only */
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