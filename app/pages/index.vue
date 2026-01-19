<script setup lang="ts">
import { ref, onMounted, onUnmounted, watch, nextTick } from 'vue';
import { useUiStore, type Section } from '~/stores/ui';
import { useCyberText } from '~/composables/useCyberText';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const uiStore = useUiStore();
const { typewriterReveal } = useCyberText();
const mainContainer = ref<HTMLElement | null>(null);

const sections: { id: string; type: Section }[] = [
  { id: 'about', type: 'ABOUT' },
  { id: 'projects', type: 'PROJECTS' },
  { id: 'skills', type: 'SKILLS' },
  { id: 'contact', type: 'CONTACT' }
];

let ctx: gsap.Context;
let lastRevealedSection = ref<Section | null>(null);

const revealSectionElements = (panel: HTMLElement, sectionType: Section) => {
  if (!panel || lastRevealedSection.value === sectionType) return;
  
  lastRevealedSection.value = sectionType;
  const elements = panel.querySelectorAll('.cyber-reveal-ins');
  elements.forEach((el, idx) => {
    typewriterReveal(el as HTMLElement, undefined, { 
      autoTrigger: false, 
      duration: 0.8, 
      delay: idx * 0.05 
    });
  });
};

onMounted(async () => {
  await nextTick();
  
  ctx = gsap.context(() => {
    const panels = gsap.utils.toArray('.scroll-panel') as HTMLElement[];
    if (panels.length === 0) return;

    // 1. Initial State: Set up all panels to be hidden and correctly layered
    panels.forEach((panel, i) => {
      gsap.set(panel, { 
        zIndex: 10 + i,
        clipPath: i === 0 ? 'inset(0% 0% 0% 0%)' : 'inset(0% 100% 0% 0%)',
        opacity: i === 0 ? 1 : 0 // Only the first panel is visible initially
      });
    });

    // Timeline Structure: 4 sections
    const totalDur = 2.2;
    
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: mainContainer.value,
        start: "top top",
        end: "+=300%", 
        pin: true,
        scrub: 0.1,
        snap: {
          snapTo: (value) => {
            const unit = value * totalDur;
            const steps = [0, 0.7, 1.4, 2.1];
            const closest = steps.reduce((prev, curr) => 
              Math.abs(curr - unit) < Math.abs(prev - unit) ? curr : prev
            );
            return closest / totalDur;
          },
          duration: { min: 0.1, max: 0.3 },
          delay: 0,
          ease: "power2.inOut"
        },
        onUpdate: (self) => {
          const progress = self.progress;
          const unit = progress * totalDur;
          
          let index;
          if (unit < 0.35) index = 0;
          else if (unit < 1.05) index = 1;
          else if (unit < 1.75) index = 2;
          else index = 3;
          
          const section = sections[index];
          if (section && uiStore.activeSection !== section.type) {
            uiStore.setActiveSection(section.type);
          }
        }
      }
    });

    // Watch for section changes to trigger reveal
    watch(() => uiStore.activeSection, (newSection, oldSection) => {
        if (uiStore.currentPhase !== 'HOME') return;
        
        const newIndex = sections.findIndex(s => s.type === newSection);
        const oldIndex = sections.findIndex(s => s.type === oldSection);
        
        if (newIndex !== -1 && panels[newIndex]) {
          if (newIndex > oldIndex) {
            revealSectionElements(panels[newIndex], newSection);
          } else {
            // Update tracker without animating when going back
            lastRevealedSection.value = newSection;
          }
        }
    });

    // Preloader Handling
    if (uiStore.currentPhase === 'HOME') {
      revealSectionElements(panels[0] as HTMLElement, 'ABOUT');
    } else {
      const unwatch = watch(() => uiStore.currentPhase, (phase) => {
        if (phase === 'HOME') {
          revealSectionElements(panels[0] as HTMLElement, 'ABOUT');
          unwatch();
        }
      });
    }

    // 2. Build Timeline: Each panel slides over the previous static ones
    tl.to({}, { duration: 0.1 }); // Initial hold

    for (let i = 1; i < panels.length; i++) {
      const panel = panels[i] as HTMLElement;
      const label = `step-${i}`;

      tl.addLabel(label)
        // Ensure panel is visible exactly when it starts its slide
        .to(panel, { opacity: 1, duration: 0.01 }, label)
        // Slide animation using clipPath
        .to(panel, { 
          clipPath: 'inset(0% 0% 0% 0%)', 
          duration: 0.6, 
          ease: "power2.inOut" 
        }, label);

      // Laser Bar Effect - Only for Projects section
      if (i === 1) {
        const drawingBar = document.createElement('div');
        drawingBar.className = 'absolute top-0 bottom-0 w-[3px] bg-cyber-yellow z-[100] shadow-[0_0_30px_#FCEE0A] pointer-events-none';
        panel.appendChild(drawingBar);

        tl.fromTo(drawingBar,
          { left: '-1%', opacity: 1 },
          { left: '101%', duration: 0.6, ease: "power2.inOut" },
          label
        ).to(drawingBar, { opacity: 0, duration: 0.05 }, `${label}+=0.55`);
      }

      tl.to({}, { duration: 0.1 }); // Hold section
    }
  });
});

onUnmounted(() => {
  if (ctx) ctx.revert();
});
</script>

<template>
  <div ref="mainContainer" class="relative w-full bg-cyber-black">
    <ProjectsModal />
    <div class="relative h-screen w-full overflow-hidden">
      
      <section id="about" class="scroll-panel absolute inset-0">
        <CyberpunkSectionHeader section="ABOUT" />
        <HomeAboutSection />
      </section>
      
      <section id="projects" class="scroll-panel absolute inset-0 overflow-hidden">
        <CyberpunkSectionHeader section="PROJECTS" />
        <ProjectsGallery />
      </section>
      
      <section id="skills" class="scroll-panel absolute inset-0">
        <CyberpunkSectionHeader section="SKILLS" />
        <HomeSkillsSection />
      </section>
      
      <section id="contact" class="scroll-panel absolute inset-0">
        <CyberpunkSectionHeader section="CONTACT" />
        <HomeContactSection />
      </section>

    </div>
  </div>
</template>

<style scoped>
.scroll-panel {
  width: 100%;
  height: 100vh;
  will-change: clip-path;
  background: var(--cyber-black);
  overflow: hidden;
}

:deep(.scroll-panel > *) {
  height: 100%;
}
</style>