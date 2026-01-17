<script setup lang="ts">
import { useUiStore } from '~/stores/ui';
// Nuxt 4 auto-imports composables from app/composables
// If strict auto-import is not enabled, un-comment the next line:
// import { useSectionTracking } from '~/composables/useSectionTracking';

const uiStore = useUiStore();

// Initialize the section tracker (handles ScrollTrigger for active section & hero visibility)
useSectionTracking();
</script>

<template>
  <div class="w-full">
    
    <!-- Global Overlay for Projects -->
    <ProjectsModal />

    <section id="hero" class="h-[100dvh] flex flex-col justify-center items-center px-4 relative overflow-hidden">
      
      <!-- Physics Background & HUD -->
      <!-- Only render heavy physics scene when we are in HOME phase -->
      <transition name="fade">
        <div v-if="uiStore.isHome()" class="absolute inset-0 z-0">
          <VisualsPhysicsScene />
          <CyberpunkHudOverlay />
        </div>
      </transition>

      <div class="relative z-10 flex flex-col items-center pointer-events-none">
        <!-- Text is now rendered inside VisualsPhysicsScene -->
      </div>

    </section>

    <!-- About Me Section -->
    <section id="about">
      <HomeAboutSection />
    </section>

    <!-- Project List (Awwwards Style) -->
    <div id="projects">
      <ProjectsGallery />
    </div>

    <!-- Passions / Hobbies Marquee -->
    <div id="passions">
      <HomePassionsTicker />
    </div>

    <!-- Footer / Next Section -->
    <section id="footer" class="h-[50vh] bg-neutral-900 flex items-center justify-center px-6 text-center">
      <h2 class="text-2xl md:text-4xl font-bold text-gray-700 uppercase tracking-widest">
        Let's Create Together
      </h2>
    </section>
  </div>
</template>

<style scoped>
/* Un piccolo trucco CSS per il testo col bordo (stroke) */
.stroke-text {
  -webkit-text-stroke: 2px rgba(255, 255, 255, 0.5);
}

/* Animazione CSS semplice per l'entrata (giusto per vedere qualcosa subito) */
@keyframes fadeInUp {
  from { opacity: 0; transform: translateY(40px); }
  to { opacity: 1; transform: translateY(0); }
}

.animate-intro {
  animation: fadeInUp 1s cubic-bezier(0.16, 1, 0.3, 1) forwards;
}

/* Transition classes */
.fade-enter-active,
.fade-leave-active {
  transition: opacity 1s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>