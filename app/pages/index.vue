<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue';
import { useUiStore, type Section } from '~/stores/ui';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const uiStore = useUiStore();
const mainContainer = ref<HTMLElement | null>(null);

const sections: { id: string; type: Section }[] = [
  { id: 'about', type: 'ABOUT' },
  { id: 'projects', type: 'PROJECTS' },
  { id: 'skills', type: 'SKILLS' },
  { id: 'contact', type: 'CONTACT' }
];

let ctx: gsap.Context;

onMounted(() => {
  ctx = gsap.context(() => {
    const panels = gsap.utils.toArray('.scroll-panel') as HTMLElement[];
    
    // Create the main scroll-driven timeline
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: mainContainer.value,
        start: "top top",
        end: `+=${sections.length * 100}%`,
        pin: true,
        scrub: 1, // Full sync with scroll
        snap: {
          snapTo: 1 / (sections.length - 1),
          duration: { min: 0.5, max: 1.2 },
          delay: 0.1,
          ease: "power3.inOut"
        },
        onUpdate: (self) => {
          // Update active section in Pinia based on progress
          // Using a small offset to ensure we trigger correctly
          const progress = self.progress;
          const index = Math.min(
            Math.floor(progress * sections.length + 0.1), 
            sections.length - 1
          );
          
          if (sections[index]) {
            uiStore.setActiveSection(sections[index].type);
          }
        }
      }
    });

    panels.forEach((panel, i) => {
      if (i === 0) {
        gsap.set(panel, { zIndex: 10 });
        return;
      }

      // Transition: Current panel is wiped over by the next one
      tl.fromTo(panel, 
        { 
          clipPath: 'inset(100% 0% 0% 0%)',
          y: 100,
          zIndex: 10 + i
        },
        { 
          clipPath: 'inset(0% 0% 0% 0%)',
          y: 0,
          duration: 1,
          ease: "none"
        }
      );

      // Animation for the content inside the panel
      tl.fromTo(panel.querySelectorAll('.reveal-group, h2, h3, p'),
        { opacity: 0, y: 30, skewY: 5 },
        { opacity: 1, y: 0, skewY: 0, stagger: 0.05, duration: 0.6, ease: "power3.out" },
        `-=0.6`
      );
    });
  });
});

onUnmounted(() => {
  if (ctx) ctx.revert();
});
</script>

<template>
  <div ref="mainContainer" class="relative w-full bg-cyber-black">
    
    <!-- Global Overlay for Projects -->
    <ProjectsModal />

    <!-- Panels Wrapper -->
    <div class="relative h-screen w-full overflow-hidden">
      
      <!-- Global Section Header -->
      <CyberpunkSectionHeader />

      <!-- About Me Section -->
      <section id="about" class="scroll-panel absolute inset-0">
        <HomeAboutSection />
      </section>

      <!-- Project List -->
      <section id="projects" class="scroll-panel absolute inset-0 overflow-hidden">
        <ProjectsGallery />
      </section>

      <!-- Skills Section -->
      <section id="skills" class="scroll-panel absolute inset-0">
        <HomeSkillsSection />
      </section>

      <!-- Contact Section -->
      <section id="contact" class="scroll-panel absolute inset-0">
        <HomeContactSection />
      </section>

    </div>

    <!-- Persistent Passions Ticker -->
    <!-- <div class="fixed bottom-0 left-0 w-full z-50 pointer-events-none pb-4 lg:pb-8">
       <HomePassionsTicker class="opacity-20" />
    </div> -->

  </div>
</template>

<style scoped>
.scroll-panel {
  width: 100%;
  height: 100vh;
  will-change: transform, clip-path;
  background: var(--cyber-black);
  overflow: hidden;
}

:deep(.scroll-panel > *) {
  height: 100%;
}
</style>