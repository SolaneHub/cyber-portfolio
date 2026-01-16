<template>
  <Transition name="overlay-fade">
    <div 
      v-if="store.selectedProject" 
      class="fixed inset-0 z-[100] bg-cyber-black overflow-hidden font-cyber"
      data-lenis-prevent
    >
      <!-- Noise Overlay -->
      <div class="absolute inset-0 pointer-events-none z-0 opacity-[0.05] noise-bg"/>
      <div class="absolute inset-0 pointer-events-none z-0 bg-scanlines opacity-[0.03]"/>
      
      <!-- Fixed Close Button -->
      <button 
        class="fixed top-8 right-8 z-[110] text-cyber-yellow hover:text-white transition-all flex items-center gap-4 group"
        @click="store.closeProject"
      >
        <span class="text-xs font-bold uppercase tracking-[0.3em] opacity-0 group-hover:opacity-100 transition-opacity">TERMINATE_SESSION</span>
        <div class="w-12 h-12 border-2 border-cyber-yellow rounded-none flex items-center justify-center group-hover:bg-cyber-yellow group-hover:text-cyber-black transition-all clip-cyber-tl shadow-[0_0_10px_rgba(252,238,10,0.3)]">
          <svg width="16" height="16" viewBox="0 0 12 12" fill="none"><path d="M1 1L11 11M11 1L1 11" stroke="currentColor" stroke-width="2"/></svg>
        </div>
      </button>

      <!-- Scroll Progress Bar -->
      <div class="fixed top-0 left-0 w-2 h-full bg-cyber-blue/10 z-[110]">
        <div ref="progressBar" class="w-full bg-cyber-blue origin-top scale-y-0 h-full shadow-[0_0_15px_#00F0FF]"/>
      </div>

      <!-- Scrolling Content Wrapper -->
      <div 
        ref="scrollContainer" 
        class="h-full overflow-y-auto overflow-x-hidden scroll-smooth snap-y snap-mandatory relative z-10"
        data-lenis-prevent
      >
        
        <!-- Page 1: Introduction -->
        <section class="section-page min-h-screen w-full flex flex-col justify-center px-6 md:px-24 py-20 relative border-b border-cyber-blue/10 snap-start">
          <div v-if="displayProject" class="max-w-5xl">
            <div class="flex items-center gap-4 mb-8">
              <div class="w-3 h-3 bg-cyber-blue animate-pulse shadow-[0_0_8px_#00F0FF]"/>
              <span class="px-3 py-1 bg-cyber-blue/10 border border-cyber-blue/30 text-[10px] font-bold uppercase tracking-[0.4em] text-cyber-blue">PHASE_01 // CONCEPT_BREACH</span>
            </div>
            
            <h1 class="text-4xl sm:text-6xl md:text-8xl lg:text-9xl font-black uppercase tracking-tighter text-white mb-12 leading-[0.8] break-words">
              {{ displayProject.name }}
            </h1>
            <p class="text-lg md:text-3xl text-gray-400 font-mono leading-relaxed max-w-3xl border-l-4 border-cyber-yellow pl-8 bg-cyber-yellow/5 py-4">
              {{ displayProject.description }}
            </p>
          </div>
          <!-- Decorative Background Text -->
          <div v-if="displayProject" class="absolute bottom-12 right-12 text-[15vw] font-black text-cyber-blue/[0.03] pointer-events-none select-none tracking-tighter">
            {{ displayProject.year }}
          </div>
        </section>

        <!-- Page 2: The Approach (History/Needs) -->
        <section class="section-page min-h-screen w-full flex flex-col justify-center px-6 md:px-24 py-20 relative border-b border-cyber-red/10 bg-cyber-gray/20">
          <div v-if="displayProject" class="max-w-4xl ml-auto text-right flex flex-col items-end">
            <div class="flex items-center gap-4 mb-8">
              <span class="px-3 py-1 bg-cyber-red/10 border border-cyber-red/30 text-[10px] font-bold uppercase tracking-[0.4em] text-cyber-red">PHASE_02 // SYSTEM_ARCHITECTURE</span>
              <div class="w-3 h-3 bg-cyber-red animate-pulse shadow-[0_0_8px_#FF003C]"/>
            </div>
            
            <h2 class="text-3xl sm:text-5xl md:text-7xl font-black uppercase tracking-tighter text-white mb-8">DECRYPTING_APPROACH</h2>
            <p class="text-base md:text-2xl text-gray-400 font-mono leading-relaxed max-w-2xl text-right">
              {{ displayProject.approach }}
            </p>
            
            <!-- Technical Specs Style -->
            <div class="mt-12 grid grid-cols-2 gap-8 text-left border-t border-white/10 pt-12 w-full max-w-md">
              <div class="bg-cyber-black/40 p-4 clip-cyber border-l-2 border-cyber-blue">
                <span class="block text-[10px] font-bold text-cyber-blue uppercase mb-2 tracking-widest">DESIGNATION</span>
                <span class="text-white text-base md:text-xl font-black uppercase cursor-pointer">{{ displayProject.role }}</span>
              </div>
              <div class="bg-cyber-black/40 p-4 clip-cyber border-l-2 border-cyber-yellow">
                <span class="block text-[10px] font-bold text-cyber-yellow uppercase mb-2 tracking-widest">ENCRYPTION</span>
                <span class="text-white text-base md:text-xl font-black uppercase">AES-256_V2</span>
              </div>
            </div>
          </div>
        </section>

        <!-- Page 3: The Goals & Conclusion -->
        <section class="section-page min-h-screen w-full flex flex-col justify-center px-6 md:px-24 py-20 relative">
          <div v-if="displayProject" class="max-w-4xl">
            <div class="flex items-center gap-4 mb-8">
              <div class="w-3 h-3 bg-cyber-green animate-pulse shadow-[0_0_8px_#00FF41]"/>
              <span class="px-3 py-1 bg-cyber-green/10 border border-cyber-green/30 text-[10px] font-bold uppercase tracking-[0.4em] text-cyber-green">PHASE_03 // FINAL_PAYLOAD</span>
            </div>
            
            <h2 class="text-3xl sm:text-5xl md:text-7xl font-black uppercase tracking-tighter text-white mb-8">SYSTEM_IMPACT</h2>
            <p class="text-base md:text-2xl text-gray-400 font-mono leading-relaxed max-w-3xl">
              {{ displayProject.goals }}
            </p>
            
            <div class="mt-20">
               <button 
                 class="group flex items-center gap-6 text-cyber-yellow font-black text-sm tracking-[0.4em] bg-cyber-yellow/5 p-6 border border-cyber-yellow/20 hover:bg-cyber-yellow hover:text-cyber-black transition-all clip-cyber"
                 @click="store.closeProject"
               >
                 <span class="animate-pulse">RETURN_TO_MAIN_FRAME</span>
                 <svg width="24" height="24" viewBox="0 0 24 24" fill="none" class="group-hover:translate-x-2 transition-transform">
                   <path d="M5 12H19M19 12L13 6M19 12L13 18" stroke="currentColor" stroke-width="3"/>
                 </svg>
               </button>
            </div>
          </div>
        </section>

      </div>
    </div>
  </Transition>
</template>

<script setup lang="ts">
import { ref, onUnmounted, watch, nextTick } from 'vue';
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
    // Disable background scroll
    if (typeof window !== 'undefined' && (window as any).lenis) {
      (window as any).lenis.stop();
    }
    if (typeof document !== 'undefined') {
      document.body.classList.add('project-overlay-open');
    }

    await nextTick();
    setTimeout(initAnimations, 100); // Small buffer for DOM rendering
  } else {
    // Enable background scroll
    if (typeof window !== 'undefined' && (window as any).lenis) {
      (window as any).lenis.start();
    }
    if (typeof document !== 'undefined') {
      document.body.classList.remove('project-overlay-open');
    }
    
    cleanupAnimations();
  }
}, { immediate: true });

onUnmounted(() => {
  if (typeof window !== 'undefined' && (window as any).lenis) (window as any).lenis.start();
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
</style>