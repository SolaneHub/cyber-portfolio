<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue';
import { useUiStore } from '~/stores/ui';
import { useSectionTracking } from '~/composables/useSectionTracking';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const uiStore = useUiStore();
const scannerWrapper = ref<HTMLElement | null>(null);
const projectsContainer = ref<HTMLElement | null>(null);
const projectsContent = ref<HTMLElement | null>(null);

// Track normal sections
useSectionTracking(['skills', 'contact']);

let ctx: gsap.Context;

onMounted(() => {
  ctx = gsap.context(() => {
    if (!scannerWrapper.value || !projectsContainer.value || !projectsContent.value) return;

    // 1. Setup Laser
    const laserBar = document.createElement('div');
    laserBar.className = 'absolute top-0 bottom-0 w-[3px] bg-cyber-yellow z-[50] shadow-[0_0_30px_#FCEE0A] pointer-events-none opacity-0';
    scannerWrapper.value.appendChild(laserBar);

    // 2. Initial State: Projects hidden
    gsap.set(projectsContainer.value, { 
      clipPath: 'inset(0% 100% 0% 0%)',
      zIndex: 20
    });

    // 3. Calculate Scroll Distance
    // We want to pin until we've scrolled through the entire projects list
    // Total Pin = 1 screen (for wipe) + (ProjectsHeight - 1 screen) (for scroll)
    const projectsHeight = projectsContent.value.offsetHeight;
    const viewportHeight = window.innerHeight;
    const scrollDistance = projectsHeight - viewportHeight;
    
    // Safety check if projects are short
    const safeScrollDist = Math.max(0, scrollDistance);
    
    // Total duration of the pinned experience
    const totalScroll = viewportHeight + safeScrollDist; 

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: scannerWrapper.value,
        start: "top top",
        end: `+=${totalScroll}`,
        pin: true,
        scrub: 0.1, // Low scrub for responsiveness
        anticipatePin: 1,
        onUpdate: (self) => {
           // Store update logic
           const p = self.progress;
           // Transition happens in the first small chunk of progress
           const transitionPoint = viewportHeight / totalScroll;
           
           if (p > transitionPoint * 0.5 && uiStore.activeSection !== 'PROJECTS') {
             uiStore.setActiveSection('PROJECTS');
           } else if (p <= transitionPoint * 0.5 && uiStore.activeSection !== 'ABOUT') {
             uiStore.setActiveSection('ABOUT');
           }
        }
      }
    });

    // --- PHASE 1: SCANNER WIPE (Over 100vh of scroll) ---
    // We normalize the duration relative to the total scroll
    const wipeDuration = viewportHeight; // 1 screen height for wipe

    tl.to(laserBar, { opacity: 1, duration: wipeDuration * 0.05 }, 0)
      .to(projectsContainer.value, { 
        clipPath: 'inset(0% 0% 0% 0%)', 
        duration: wipeDuration, 
        ease: "none" 
      }, 0)
      .to(laserBar, { 
        left: '100%', 
        duration: wipeDuration, 
        ease: "none" 
      }, 0)
      .to(laserBar, { opacity: 0, duration: wipeDuration * 0.1 }, `>${wipeDuration * -0.1}`);

    // --- PHASE 2: FAKE SCROLL (Remaining distance) ---
    // Only if there is content to scroll
    if (safeScrollDist > 0) {
      tl.to(projectsContent.value, {
        y: -safeScrollDist,
        duration: safeScrollDist,
        ease: "none"
      }, `>${wipeDuration * 0}`); // Start immediately after wipe? Or overlap slightly?
      // Typically we start scrolling AFTER wipe is done.
      // Note: GSAP durations in timeline with scrub map 1:1 to scroll pixels if configured right, 
      // but here we just need relative proportions. 
      // Setting duration to the pixel value makes it proportional to the trigger 'end' value.
    }

  });
});

onUnmounted(() => {
  if (ctx) ctx.revert();
});
</script>

<template>
  <div class="relative w-full bg-cyber-black">
    
    <!-- Pinned Scanner Wrapper (Acts as a viewport) -->
    <div ref="scannerWrapper" class="relative w-full h-screen overflow-hidden">
      
      <!-- Layer 1: About (Static Background) -->
      <div class="absolute inset-0 z-10 w-full h-full">
         <CyberpunkSectionHeader section="ABOUT" />
         <HomeAboutSection />
      </div>
      
      <!-- Layer 2: Projects Container (Clipped Overlay) -->
      <div ref="projectsContainer" class="absolute inset-0 z-20 w-full h-full bg-cyber-black overflow-hidden">
         <CyberpunkSectionHeader section="PROJECTS" />
         
         <!-- The actual long content that we will translate Y -->
         <div ref="projectsContent" class="w-full h-auto">
            <ProjectsGallery />
         </div>
      </div>

    </div>

    <!-- Normal Flow Sections -->
    <div class="relative z-50 bg-cyber-black">
      <section id="skills" class="min-h-screen">
        <CyberpunkSectionHeader section="SKILLS" />
        <HomeSkillsSection />
      </section>
      
      <section id="contact" class="min-h-screen">
        <CyberpunkSectionHeader section="CONTACT" />
        <HomeContactSection />
      </section>
    </div>

  </div>
</template>

<style scoped>
:deep(section) {
  width: 100%;
}
</style>