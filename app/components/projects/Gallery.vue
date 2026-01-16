<template>
  <div ref="sectionRef" class="w-full h-screen bg-cyber-black font-cyber overflow-hidden">
    <div class="h-full flex flex-col px-4 md:px-16 py-8 md:py-12 relative">
      
      <!-- Title -->
      <div class="mb-8 md:mb-12 flex flex-col gap-1 z-50">
        <div class="flex flex-col gap-1 w-fit">
          <h2 class="text-xs md:text-sm font-bold uppercase tracking-[0.4em] text-cyber-yellow">
            DATABANK // PROJECTS ({{ projects.length }})
          </h2>
          <div class="h-[2px] w-full bg-cyber-yellow shadow-[0_0_8px_#FCEE0A]"/>
        </div>
      </div>

      <!-- Horizontal Stacking Container -->
      <div ref="cardsContainer" class="relative flex-grow flex items-center justify-center">
        <div 
          v-for="(project, index) in projects" 
          :key="index"
          :ref="(el) => { if(el) projectRefs[index] = el as HTMLElement }"
          class="project-item group absolute w-[85vw] md:w-[70vw] max-w-6xl cursor-pointer will-change-transform"
          :style="{ zIndex: index + 10 }"
          @click="open(project)"
          @mouseenter="handleMouseEnter(project)"
          @mouseleave="handleMouseLeave(project)"
        >
          <!-- Project Content -->
          <div class="relative w-full aspect-[16/9] bg-cyber-gray clip-cyber border-r-4 border-b-4 border-transparent group-hover:border-cyber-blue transition-all duration-300 overflow-hidden mb-6 shadow-[0_0_50px_rgba(0,0,0,0.9)]">
             <!-- Background Grid -->
             <div class="absolute inset-0 bg-grid opacity-10"/>

             <!-- Index Number -->
             <div class="absolute top-6 left-8 flex flex-col items-center gap-1 z-10">
               <span class="text-xs md:text-sm font-black text-cyber-blue drop-shadow-[0_0_5px_#00F0FF]">ID_0{{ index + 1 }}</span>
               <div class="w-[1px] h-8 bg-cyber-blue/40"/>
             </div>

             <!-- Decoration Corners -->
             <div class="absolute top-4 right-4 w-8 h-8 border-t-2 border-r-2 border-white/20 group-hover:border-cyber-yellow transition-colors"/>
             <div class="absolute bottom-4 left-4 w-8 h-8 border-b-2 border-l-2 border-white/20 group-hover:border-cyber-yellow transition-colors"/>
             
             <!-- Video/Media Container -->
             <div class="absolute inset-0 z-0">
               <video
                 v-if="project.name === 'PokeMMO Compendium'"
                 ref="pokemonVideo"
                 loop
                 muted
                 playsinline
                 preload="auto"
                 class="w-full h-full object-cover transition-opacity duration-700 grayscale group-hover:grayscale-0 opacity-20 group-hover:opacity-60"
               >
                 <source :src="currentPokemonVideo" type="video/mp4">
               </video>
               <!-- Fallback overlay -->
               <div v-else class="w-full h-full bg-cyber-blue opacity-5 group-hover:opacity-20 transition-opacity duration-500"/>
               
               <!-- Glitch Scanline -->
               <div class="absolute inset-0 bg-scanlines opacity-20 pointer-events-none"/>
             </div>

             <!-- Project Title Center -->
             <div class="absolute inset-0 flex flex-col items-center justify-center z-10 px-4">
                <div class="project-title-wrapper transition-all duration-500 group-hover:scale-110">
                   <h3 class="text-3xl sm:text-5xl md:text-8xl font-black uppercase tracking-tighter text-white group-hover:text-cyber-yellow group-hover:text-glow-yellow transition-all duration-300 text-center break-words whitespace-normal max-w-full">
                     {{ project.name }}
                   </h3>
                </div>
                
                <!-- Hover Hint: View Project -->
                <div class="mt-8 px-8 py-3 bg-cyber-yellow text-cyber-black font-black text-xs uppercase tracking-[0.3em] clip-cyber 
                            opacity-0 translate-y-8 group-hover:opacity-100 group-hover:translate-y-0 
                            transition-all duration-500 ease-out pointer-events-none shadow-[0_0_20px_rgba(252,238,10,0.5)]">
                  INITIALIZE_LINK
                </div>
             </div>

             <!-- Bottom Info HUD -->
             <div class="absolute bottom-6 right-8 flex flex-col items-end font-mono text-[10px] text-cyber-blue/60 group-hover:text-cyber-blue transition-colors">
               <span>LATENCY: 4ms</span>
               <span>AUTH_LEVEL: ROOT</span>
             </div>
          </div>

          <!-- Project Info Footer -->
          <div class="flex justify-between items-end w-full px-4 border-l-2 border-cyber-yellow/20 bg-cyber-black/95 backdrop-blur-md py-4">
            <div class="flex flex-col">
              <span class="text-xs font-bold text-cyber-blue tracking-widest uppercase mb-1">DESIGNATION</span>
              <span class="text-xl md:text-4xl font-black text-white group-hover:text-cyber-yellow transition-colors tracking-tighter cursor-pointer">{{ project.role }}</span>
            </div>
            <div class="flex flex-col items-end">
               <span class="text-xs font-bold text-cyber-red tracking-widest uppercase mb-1">TIMESTAMP</span>
               <span class="text-lg md:text-2xl font-mono text-gray-500 group-hover:text-white transition-colors">{{ project.year }}</span>
            </div>
          </div>
        </div>
      </div>

      <!-- HUD Progress Indicator -->
      <div class="absolute bottom-12 left-4 md:left-16 right-4 md:right-16 z-50 flex flex-col gap-2">
        <div class="flex justify-between items-end font-mono text-[10px] text-cyber-blue">
            <span class="animate-pulse">ACCESSING_FILES...</span>
            <span>{{ Math.round(scrollProgress * 100) }}%</span>
        </div>
        <div class="h-1 w-full bg-cyber-blue/20 overflow-hidden">
            <div 
                class="h-full bg-cyber-blue shadow-[0_0_10px_#00F0FF] transition-all duration-150 ease-out"
                :style="{ width: `${scrollProgress * 100}%` }"
            />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue';
import { useProjectStore } from '~/stores/projects';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface ProjectItem {
  name: string;
  role: string;
  year: string;
  color: string;
}

const store = useProjectStore();
const sectionRef = ref<HTMLElement | null>(null);
const cardsContainer = ref<HTMLElement | null>(null);
const projectRefs = ref<HTMLElement[]>([]);
const pokemonVideo = ref<HTMLVideoElement[]>([]);
const scrollProgress = ref(0);

const currentPokemonVideo = '/pokemon.mp4';

const handleMouseEnter = (project: ProjectItem) => {
  if (project.name === 'PokeMMO Compendium') {
    const videoEl = pokemonVideo.value[0];
    if (videoEl) {
      videoEl.play().catch((error: Error) => {
        if (error.name !== 'AbortError') {
          console.warn('Video play failed:', error);
        }
      });
    }
  }
};

const handleMouseLeave = (project: ProjectItem) => {
  if (project.name === 'PokeMMO Compendium') {
    const videoEl = pokemonVideo.value[0];
    if (videoEl) {
      videoEl.pause();
      videoEl.currentTime = 0;
    }
  }
};

const projects: ProjectItem[] = [
  { name: "PokeMMO Compendium", role: "Lead Developer", year: "2023", color: "#FF6347" },
  { name: "AppMe", role: "Full Stack Developer", year: "2024", color: "#4682B4" },
  { name: "Garaging", role: "Frontend Engineer", year: "2024", color: "#32CD32" },
  { name: "DDM Solutions", role: "Creative Developer", year: "2025", color: "#DA70D6" },
];

const open = (project: ProjectItem) => {
  store.openProject(project.name, project.color);
};

onMounted(() => {
  if (!sectionRef.value || !cardsContainer.value) return;

  const cards = projectRefs.value;
  
  // Reset scroll progress for refresh
  scrollProgress.value = 0;

  // Initial state: first card in center, others far right
  gsap.set(cards.slice(1), { x: () => window.innerWidth });

  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: sectionRef.value,
      start: "top top",
      end: () => `+=${cards.length * 80}%`, // Further reduced for overall snappiness
      pin: true,
      scrub: 0.6, // Even more responsive
      onUpdate: (self) => {
        scrollProgress.value = self.progress;
      }
    }
  });

  cards.forEach((card, index) => {
    if (index === 0) return;

    // Shift start time so the first transition (index 1) starts at 0
    const startTime = index - 1;

    // Direct overlap animation
    tl.to(card, {
      x: 0,
      ease: "none",
    }, startTime);

    // Stacking effects for ALL previous cards
    for(let i = 0; i < index; i++) {
        const prevCard = cards[i];
        if (prevCard) {
            tl.to(prevCard, {
                scale: 1 - (index - i) * 0.04,
                x: -(index - i) * 30,
                opacity: 1 - (index - i) * 0.1,
                ease: "none"
            }, startTime);
        }
    }
  });
});

onUnmounted(() => {
  ScrollTrigger.getAll().forEach(t => t.kill());
});
</script>

<style scoped>
.bg-grid {
  background-size: 30px 30px;
  background-image:
    linear-gradient(to right, rgba(0, 240, 255, 0.05) 1px, transparent 1px),
    linear-gradient(to bottom, rgba(0, 240, 255, 0.05) 1px, transparent 1px);
}

.bg-scanlines {
  background: repeating-linear-gradient(
    0deg,
    transparent,
    transparent 2px,
    rgba(0, 0, 0, 0.4) 3px
  );
}

.will-change-transform {
  will-change: transform, opacity;
}
</style>