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

const revealSectionElements = (panel: HTMLElement) => {
  if (!panel) return;
  const elements = panel.querySelectorAll('.cyber-reveal-ins, .project-item');
  elements.forEach((el, idx) => {
    typewriterReveal(el as HTMLElement, undefined, { 
      autoTrigger: false, 
      duration: 0.8, 
      delay: idx * 0.1 
    });
  });
};

onMounted(async () => {
  await nextTick();
  
  ctx = gsap.context(() => {
    const panels = gsap.utils.toArray('.scroll-panel') as HTMLElement[];
    if (panels.length === 0) return;

    // Timeline Structure: 4 sections
    // H1 (0.1), T1 (0.6), H2 (0.1), T2 (0.6), H3 (0.1), T3 (0.6), H4 (0.1)
    // Total duration: 0.1 + (0.6 + 0.1) * 3 = 2.2 units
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
          const isForward = self.direction > 0;
          
          let index;
          if (isForward) {
            // Forward: change as soon as transition starts
            if (unit >= 1.5) index = 3;
            else if (unit >= 0.8) index = 2;
            else if (unit >= 0.1) index = 1;
            else index = 0;
          } else {
            // Backward: change as soon as backward transition starts
            if (unit <= 0.7) index = 0;
            else if (unit <= 1.4) index = 1;
            else if (unit <= 2.1) index = 2;
            else index = 3;
          }
          
          const section = sections[index];
          if (section && uiStore.activeSection !== section.type) {
            uiStore.setActiveSection(section.type);
          }
        }
      }
    });

    // 1. Initial State & Preloader Handling
    const firstPanel = panels[0];
    if (firstPanel) {
      gsap.set(firstPanel, { zIndex: 10 });
      
      const triggerInitial = () => {
        // Small delay after preloader hides to ensure everything is ready
        setTimeout(() => {
          revealSectionElements(firstPanel);
        }, 500);
      };

      if (uiStore.currentPhase === 'HOME') {
        triggerInitial();
      } else {
        const unwatch = watch(() => uiStore.currentPhase, (phase) => {
          if (phase === 'HOME') {
            triggerInitial();
            unwatch();
          }
        });
      }
    }

    // 2. Build Timeline (Step by step for 4 panels)
    tl.to({}, { duration: 0.1 }); // Hold 1

    for (let i = 1; i < panels.length; i++) {
      const panel = panels[i] as HTMLElement;
      const prevPanel = panels[i-1] as HTMLElement;
      const label = `step-${i}`;

      tl.addLabel(label)
        .fromTo(panel, 
          { clipPath: 'inset(0% 100% 0% 0%)', zIndex: 10 + i, opacity: 1 },
          { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.6, ease: "power2.inOut" },
          label
        )
        .to(prevPanel, {
          opacity: 0, scale: 0.95, filter: 'blur(20px)',
          duration: 0.6, ease: "power2.inOut"
        }, label);

      // Laser Bar
      const drawingBar = document.createElement('div');
      drawingBar.className = 'absolute top-0 bottom-0 w-[3px] bg-cyber-yellow z-[100] shadow-[0_0_30px_#FCEE0A] pointer-events-none';
      panel.appendChild(drawingBar);

      tl.fromTo(drawingBar,
        { left: '-1%', opacity: 1 },
        { left: '101%', duration: 0.6, ease: "power2.inOut" },
        label
      ).to(drawingBar, { opacity: 0, duration: 0.05 }, `${label}+=0.55`);

      // Progressive Reveal
      const revealElements = Array.from(panel.querySelectorAll('.cyber-reveal-ins, .project-item')) as HTMLElement[];
      tl.fromTo(revealElements,
        { opacity: 0 },
        { 
          opacity: 1, 
          stagger: (idx, target: HTMLElement) => {
             const rect = target.getBoundingClientRect();
             const panelRect = panel.getBoundingClientRect();
             const relativeLeft = (rect.left - panelRect.left) / panelRect.width;
             return Math.max(0, relativeLeft * 0.5); 
          },
          duration: 0.01, 
          ease: "none",
          onStart: function() {
            const el = this.targets()[0] as HTMLElement;
            typewriterReveal(el, undefined, { autoTrigger: false, duration: 0.3 });
          }
        },
        label
      );

      tl.to({}, { duration: 0.1 }); 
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
  will-change: clip-path, opacity, filter;
  background: var(--cyber-black);
  overflow: hidden;
}

:deep(.scroll-panel > *) {
  height: 100%;
}
</style>