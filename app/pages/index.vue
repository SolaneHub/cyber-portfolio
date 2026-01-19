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
    // Pin ONLY for the wipe duration (1 screen)
    const viewportHeight = window.innerHeight;
    const totalScroll = viewportHeight; 

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: scannerWrapper.value,
        start: "top top",
        end: `+=${totalScroll}`,
        pin: true,
        scrub: true,
        anticipatePin: 1
      }
    });

    // --- PHASE 1: SCANNER WIPE (100vh) ---
    tl.to(laserBar, { opacity: 1, duration: 0.1 }, 0)
      .to(projectsContainer.value, { 
        clipPath: 'inset(0% 0% 0% 0%)', 
        duration: 1, 
        ease: "none" 
      }, 0)
      .to(laserBar, { 
        left: '100%', 
        duration: 1, 
        ease: "none" 
      }, 0)
      .to(laserBar, { opacity: 0, duration: 0.1 }, 0.9);
      
    // Phase 2 Removed: Native scroll takes over after unpin.

  });
});
</script>

<template>
  <div class="relative w-full bg-cyber-black">
    
    <!-- Pinned Scanner Wrapper -->
    <div ref="scannerWrapper" class="scanner-wrapper relative w-full h-screen">
      
      <!-- Layer 1: About -->
      <div class="absolute inset-0 z-10 w-full h-full">
         <CyberpunkSectionHeader section="ABOUT" />
         <HomeAboutSection />
      </div>
      
      <!-- Layer 2: Projects Container -->
      <div ref="projectsContainer" class="absolute inset-0 z-20 w-full h-full bg-cyber-black overflow-hidden" style="clip-path: inset(0% 100% 0% 0%)">
         <CyberpunkSectionHeader section="PROJECTS" />
         
         <!-- Content inside -->
         <div ref="projectsContent" class="w-full h-full overflow-y-auto custom-scrollbar">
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