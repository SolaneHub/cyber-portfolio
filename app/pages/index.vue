<script setup>
import { onMounted, onUnmounted } from 'vue';
import { useUiStore } from '~/stores/uiStore';

const uiStore = useUiStore();

let observer = null;
let heroObserver = null;

onMounted(() => {
  // 1. Section Tracker (for Active State / Navigation)
  const options = {
    root: null,
    rootMargin: '0px',
    threshold: 0.4 // Trigger when 40% of the section is visible
  };

  observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const id = entry.target.id;
        // Map IDs to Store Section types
        switch (id) {
          case 'hero':
            uiStore.setActiveSection('HERO');
            break;
          case 'about':
            uiStore.setActiveSection('ABOUT');
            break;
          case 'projects':
            uiStore.setActiveSection('PROJECTS');
            break;
          case 'passions':
            uiStore.setActiveSection('PASSIONS');
            break;
          case 'footer':
            uiStore.setActiveSection('FOOTER');
            break;
        }
      }
    });
  }, options);

  const sections = document.querySelectorAll('section[id], div[id="projects"], div[id="passions"]'); 
  sections.forEach((section) => {
    observer.observe(section);
  });

  // 2. Hero Visibility Tracker (Strictly for Animation Performance)
  // We want the animation to run as long as even 1 pixel of the hero is visible.
  heroObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      uiStore.setHeroVisible(entry.isIntersecting);
    });
  }, { threshold: 0, rootMargin: '200px' }); // Extra margin to ensure no premature cutoff

  const heroSection = document.getElementById('hero');
  if (heroSection) heroObserver.observe(heroSection);
});

onUnmounted(() => {
  if (observer) observer.disconnect();
  if (heroObserver) heroObserver.disconnect();
});
</script>

<template>
  <div class="w-full">
    
    <!-- Global Overlay for Projects -->
    <ProjectOverlay />

    <!-- 1. Cinematic Scroll Intro -->
    <CyberpunkCinematicIntro />

    <section id="hero" class="h-[100dvh] flex flex-col justify-center items-center px-4 relative overflow-hidden">
      
      <!-- Physics Background & HUD -->
      <!-- Only render heavy physics scene when we are in HOME phase -->
      <transition name="fade">
        <div v-if="uiStore.isHome()" class="absolute inset-0 z-0">
          <PhysicsInteractivePhysicsScene />
          <CyberpunkHUD />
        </div>
      </transition>

      <div class="relative z-10 flex flex-col items-center pointer-events-none">
        <!-- Text is now rendered inside PhysicsInteractivePhysicsScene -->
      </div>

    </section>

    <!-- About Me Section -->
    <section id="about">
      <HomeAbout />
    </section>

    <!-- Project List (Awwwards Style) -->
    <div id="projects">
      <HomeProjectList />
    </div>

    <!-- Passions / Hobbies Marquee -->
    <div id="passions">
      <HomePassionsMarquee />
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