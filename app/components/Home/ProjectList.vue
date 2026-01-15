<template>
  <div ref="sectionRef" class="w-full bg-black overflow-hidden">
    <!-- Pinning Container -->
    <div class="h-screen flex items-center relative">
      
      <!-- Title (Sticky during horizontal scroll) -->
      <div class="absolute top-10 left-4 md:left-16 z-20">
        <h2 class="text-sm font-mono uppercase tracking-[0.2em] text-gray-500">
          Selected Works ({{ projects.length }})
        </h2>
      </div>

      <!-- Horizontal Moving Track -->
      <div ref="trackRef" class="flex items-center gap-10 md:gap-32 px-4 md:px-16 whitespace-nowrap">
        <div 
          v-for="(project, index) in projects" 
          :key="index"
          :ref="(el) => { if(el) projectRefs[index] = el }"
          @click="open(project, index)"
          @mouseenter="handleMouseEnter(project)"
          @mouseleave="handleMouseLeave(project)"
          class="project-item group relative inline-flex flex-col flex-shrink-0 w-[80vw] md:w-[60vw] max-w-5xl cursor-pointer transition-colors"
        >
          <!-- Project Content -->
          <div class="relative w-full aspect-[16/9] bg-neutral-900 border border-white/10 overflow-hidden mb-6">
             <!-- Index Number -->
             <span class="absolute top-4 left-6 text-sm font-mono text-gray-500 z-10">0{{ index + 1 }}</span>
             
             <!-- Video Mask Background (PokeMMO specific or generic) -->
             <div class="absolute inset-0 z-0">
               <video
                 v-if="project.name === 'PokeMMO Compendium'"
                 ref="pokemonVideo"
                 loop
                 muted
                 playsinline
                 preload="auto"
                 class="w-full h-full object-cover transition-opacity duration-700"
                 :class="videoModeActive ? 'opacity-40' : 'opacity-0'"
               >
                 <source :src="currentPokemonVideo" type="video/mp4">
               </video>
               <!-- Fallback/Static Color overlay on hover -->
               <div v-else class="w-full h-full bg-white opacity-0 group-hover:opacity-5 transition-opacity duration-500"></div>
             </div>

             <!-- Project Title Center -->
             <div class="absolute inset-0 flex flex-col items-center justify-center z-10">
                <div class="project-title-wrapper transition-transform duration-500 group-hover:-translate-y-4">
                   <h3 class="text-4xl md:text-7xl font-bold uppercase tracking-tighter text-white stroke-text-hover text-center">
                     {{ project.name }}
                   </h3>
                </div>
                
                <!-- Hover Hint: View Project -->
                <div class="mt-6 px-6 py-2 bg-white/10 backdrop-blur-md border border-white/20 rounded-full 
                            opacity-0 scale-90 translate-y-4 group-hover:opacity-100 group-hover:scale-100 group-hover:translate-y-0 
                            transition-all duration-500 ease-out pointer-events-none">
                  <span class="text-white font-mono text-xs uppercase tracking-[0.2em]">View Project</span>
                </div>
             </div>
          </div>

          <!-- Project Info Footer -->
          <div class="flex justify-between items-start w-full px-2">
            <div class="flex flex-col">
              <span class="text-xl md:text-3xl font-light text-gray-400 group-hover:text-white transition-colors">{{ project.role }}</span>
            </div>
            <span class="text-sm font-mono text-gray-500 uppercase mt-2">{{ project.year }}</span>
          </div>
        </div>
        
        <!-- Ending Spacer -->
        <div class="w-[20vw] flex-shrink-0"></div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted, watch } from 'vue';
import { useProjectStore } from '~/stores/projectStore';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const store = useProjectStore();
const sectionRef = ref<HTMLElement | null>(null);
const trackRef = ref<HTMLElement | null>(null);
const projectRefs = ref<any[]>([]);

let scrollTriggerInstance: ScrollTrigger | null = null;

// ... (keep Pokemon Video Logic same as before)
const currentPokemonVideo = '/pokemon.mp4';
const pokemonVideo = ref<any[]>([]);
const videoModeActive = ref(false);
let hoverTimeout: any = null;

const handleMouseEnter = (project: any) => {
  if (project.name === 'PokeMMO Compendium') {
    videoModeActive.value = true;
    const videoEl = Array.isArray(pokemonVideo.value) ? pokemonVideo.value[0] : pokemonVideo.value;
    if (videoEl) {
      videoEl.play().catch((error) => {
        if (error.name !== 'AbortError') {
          console.warn('Video play failed:', error);
        }
      });
    }
  }
};

const handleMouseLeave = (project: any) => {
  if (project.name === 'PokeMMO Compendium') {
    videoModeActive.value = false;
    const videoEl = Array.isArray(pokemonVideo.value) ? pokemonVideo.value[0] : pokemonVideo.value;
    if (videoEl) {
      videoEl.pause();
      videoEl.currentTime = 0;
    }
  }
};

const projects = [
  { name: "PokeMMO Compendium", role: "Lead Developer", year: "2023", color: "#FF6347" },
  { name: "AppMe", role: "Full Stack Developer", year: "2024", color: "#4682B4" },
  { name: "Garaging", role: "Frontend Engineer", year: "2024", color: "#32CD32" },
  { name: "DDM Solutions", role: "Creative Developer", year: "2025", color: "#DA70D6" },
];

const open = (project: any, index: number) => {
  store.openProject(project.name, project.color);
};

onMounted(() => {
  if (!trackRef.value || !sectionRef.value) return;

  const track = trackRef.value;
  // Calculate total travel distance: track width - window width
  const totalWidth = track.scrollWidth;
  const windowWidth = window.innerWidth;
  const xTranslate = -(totalWidth - windowWidth);

  scrollTriggerInstance = ScrollTrigger.create({
    trigger: sectionRef.value,
    start: "top top",
    end: () => `+=${totalWidth}`,
    pin: true,
    scrub: 1,
    // markers: true,
    animation: gsap.to(track, {
      x: xTranslate,
      ease: "none"
    })
  });
});

onUnmounted(() => {
  if (scrollTriggerInstance) scrollTriggerInstance.kill();
});
</script>

<style scoped>
.stroke-text-hover {
  transition: all 0.5s ease;
}
.group:hover .stroke-text-hover {
  -webkit-text-stroke: 1px white;
  color: transparent;
}
</style>
