<template>
  <Transition name="overlay-fade">
    <div 
      v-if="store.selectedProject" 
      class="fixed inset-0 z-[100] bg-black overflow-hidden"
      data-lenis-prevent
    >
      
      <!-- Fixed Close Button -->
      <button 
        @click="store.closeProject"
        class="fixed top-8 right-8 z-[110] text-white/50 hover:text-white transition-colors flex items-center gap-2 group"
      >
        <span class="text-xs font-mono uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity">Close Case Study</span>
        <div class="w-10 h-10 border border-white/20 rounded-full flex items-center justify-center group-hover:rotate-90 transition-transform">
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M1 1L11 11M11 1L1 11" stroke="currentColor" stroke-width="1.5"/></svg>
        </div>
      </button>

      <!-- Scroll Progress Bar -->
      <div class="fixed top-0 left-0 w-1 h-full bg-white/5 z-[110]">
        <div ref="progressBar" class="w-full bg-white origin-top scale-y-0 h-full"></div>
      </div>

      <!-- Scrolling Content Wrapper -->
      <div 
        ref="scrollContainer" 
        class="h-full overflow-y-auto overflow-x-hidden scroll-smooth snap-y snap-mandatory"
        data-lenis-prevent
      >
        
        <!-- Page 1: Introduction -->
        <section class="section-page min-h-screen w-full flex flex-col justify-center px-8 md:px-24 py-20 relative border-b border-white/5 snap-start">
          <div class="max-w-4xl" v-if="displayProject">
            <span class="inline-block px-3 py-1 border border-white/20 rounded-full text-[10px] font-mono uppercase tracking-[0.3em] text-white/40 mb-8">01 / Concept</span>
            <h1 class="text-6xl md:text-9xl font-bold uppercase tracking-tighter text-white mb-8 leading-[0.85]">
              {{ displayProject.name }}
            </h1>
            <p class="text-xl md:text-3xl text-gray-400 font-light leading-relaxed max-w-2xl">
              {{ displayProject.description }}
            </p>
          </div>
          <!-- Decorative Year -->
          <div class="absolute bottom-12 right-12 text-[15vw] font-black text-white/[0.02] pointer-events-none select-none" v-if="displayProject">
            {{ displayProject.year }}
          </div>
        </section>

        <!-- Page 2: The Approach (History/Needs) -->
        <section class="section-page min-h-screen w-full flex flex-col justify-center px-8 md:px-24 py-20 relative border-b border-white/5 bg-neutral-900/30">
          <div class="max-w-4xl ml-auto text-right flex flex-col items-end" v-if="displayProject">
            <span class="inline-block px-3 py-1 border border-white/20 rounded-full text-[10px] font-mono uppercase tracking-[0.3em] text-white/40 mb-8">02 / The Approach</span>
            <h2 class="text-5xl md:text-7xl font-bold uppercase tracking-tighter text-white mb-8">Solving the Complexity</h2>
            <p class="text-lg md:text-2xl text-gray-400 font-light leading-relaxed max-w-xl">
              {{ displayProject.approach }}
            </p>
            
            <!-- Technical Specs Style -->
            <div class="mt-12 grid grid-cols-2 gap-8 text-left border-t border-white/10 pt-12 w-full max-w-md">
              <div>
                <span class="block text-[10px] font-mono text-white/30 uppercase mb-2">Role</span>
                <span class="text-white text-lg">{{ displayProject.role }}</span>
              </div>
              <div>
                <span class="block text-[10px] font-mono text-white/30 uppercase mb-2">Focus</span>
                <span class="text-white text-lg">Scalability</span>
              </div>
            </div>
          </div>
        </section>

        <!-- Page 3: The Goals & Conclusion -->
        <section class="section-page min-h-screen w-full flex flex-col justify-center px-8 md:px-24 py-20 relative">
          <div class="max-w-4xl" v-if="displayProject">
            <span class="inline-block px-3 py-1 border border-white/20 rounded-full text-[10px] font-mono uppercase tracking-[0.3em] text-white/40 mb-8">03 / The Impact</span>
            <h2 class="text-5xl md:text-7xl font-bold uppercase tracking-tighter text-white mb-8">Final Outcome</h2>
            <p class="text-lg md:text-2xl text-gray-400 font-light leading-relaxed max-w-2xl">
              {{ displayProject.goals }}
            </p>
            
            <div class="mt-20">
               <button 
                 @click="store.closeProject"
                 class="group flex items-center gap-4 text-white font-mono text-sm tracking-widest"
               >
                 <span class="w-12 h-[1px] bg-white/30 group-hover:w-20 transition-all"></span>
                 BACK TO PROJECTS
               </button>
            </div>
          </div>
        </section>

      </div>
    </div>
  </Transition>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted, watch, nextTick } from 'vue';
import { useProjectStore } from '~/stores/projectStore';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const store = useProjectStore();
const scrollContainer = ref<HTMLElement | null>(null);
const progressBar = ref<HTMLElement | null>(null);
const displayProject = ref(store.selectedProject);
let st: ScrollTrigger | null = null;
let revealTriggers: ScrollTrigger[] = [];

const initAnimations = () => {
  if (!scrollContainer.value) return;

  // 1. Progress Bar Animation
  st = ScrollTrigger.create({
    trigger: scrollContainer.value,
    scroller: scrollContainer.value,
    start: "top top",
    end: "bottom bottom",
    onUpdate: (self) => {
      if (progressBar.value) {
        gsap.set(progressBar.value, { scaleY: self.progress });
      }
    }
  });

  // 2. Reveal Animations for each section
  const sections = scrollContainer.value.querySelectorAll('.section-page');
  sections.forEach((section) => {
    const trigger = ScrollTrigger.create({
      trigger: section,
      scroller: scrollContainer.value,
      start: "top 80%",
      onEnter: () => {
        gsap.fromTo(section.querySelectorAll('h1, h2, p, span, div'), 
          { y: 50, opacity: 0 },
          { y: 0, opacity: 1, duration: 1, stagger: 0.1, ease: "power4.out" }
        );
      }
    });
    revealTriggers.push(trigger);
  });
};

const cleanupAnimations = () => {
  if (st) st.kill();
  revealTriggers.forEach(t => t.kill());
  revealTriggers = [];
};

// Re-init when project changes
watch(() => store.selectedProject, async (newVal) => {
  if (newVal) {
    displayProject.value = newVal;
    console.log('Project opened, stopping scroll');
    // Disable background scroll
    if (typeof window !== 'undefined' && window.lenis) {
      window.lenis.stop();
    } else {
      console.warn('Lenis not found on window');
    }
    if (typeof document !== 'undefined') {
      document.body.classList.add('project-overlay-open');
    }

    await nextTick();
    setTimeout(initAnimations, 100); // Small buffer for DOM rendering
  } else {
    console.log('Project closed, starting scroll');
    // Enable background scroll
    if (typeof window !== 'undefined' && window.lenis) {
      window.lenis.start();
    }
    if (typeof document !== 'undefined') {
      document.body.classList.remove('project-overlay-open');
    }
    
    cleanupAnimations();
  }
}, { immediate: true });

onUnmounted(() => {
  if (typeof window !== 'undefined' && window.lenis) window.lenis.start();
  if (typeof document !== 'undefined') {
    document.body.style.overflow = '';
  }
  cleanupAnimations();
});
</script>

<style scoped>
.overlay-fade-enter-active,
.overlay-fade-leave-active {
  transition: all 0.8s cubic-bezier(0.16, 1, 0.3, 1);
}

.overlay-fade-enter-from {
  opacity: 0;
  transform: translateY(100%);
}

.overlay-fade-leave-to {
  opacity: 0;
  transform: translateY(-100%);
}

.section-page {
  /* Smooth scroll support */
  scroll-snap-align: start;
}

::-webkit-scrollbar {
  display: none;
}
</style>