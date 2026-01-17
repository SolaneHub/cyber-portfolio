<template>
  <div ref="sectionRef" class="w-full h-screen bg-cyber-black font-cyber overflow-hidden relative">
    
    <!-- Fixed Background Elements (Stars/Grid) that don't zoom -->
    <div class="fixed inset-0 pointer-events-none z-0">
      <div class="absolute inset-0 bg-grid opacity-20"/>
      <div class="absolute inset-0 bg-scanlines opacity-10"/>
    </div>

    <!-- Container for the Zoom Effect -->
    <div class="relative w-full h-full overflow-hidden flex items-center justify-center perspective-container">
      
      <!-- HUD Header (Fixed UI) -->
      <div class="absolute top-8 left-8 md:left-16 z-50 flex flex-col gap-1 pointer-events-none mix-blend-difference">
        <h2 class="text-xs md:text-sm font-bold uppercase tracking-[0.4em] text-cyber-yellow">
          DATABANK // SCATTERED_NET
        </h2>
        <div class="h-[2px] w-24 bg-cyber-yellow shadow-[0_0_8px_#FCEE0A]"/>
      </div>

      <!-- The "World" that scales up -->
      <div ref="cardsContainer" class="relative w-full h-full flex items-center justify-center transform-style-3d">
        
        <div 
          v-for="(project, index) in projects" 
          :key="index"
          :ref="(el) => { if(el) projectRefs[index] = el as HTMLElement }"
          class="project-card absolute group hover:z-50 transition-all duration-300"
          :class="getScatterClasses(index)"
        >
          <!-- Card Content -->
          <div class="relative w-[300px] sm:w-[400px] md:w-[500px] aspect-[4/3] bg-cyber-black border border-cyber-blue/30 hover:border-cyber-yellow hover:shadow-[0_0_30px_rgba(252,238,10,0.3)] transition-all duration-300 clip-cyber flex flex-col overflow-hidden">
            
            <!-- Image/Video Area -->
            <div class="relative h-2/3 w-full overflow-hidden bg-cyber-gray/20">
               <!-- Background Placeholder -->
               <div class="absolute inset-0 z-0">
                 <div class="w-full h-full bg-cyber-blue/10 group-hover:bg-cyber-blue/20 transition-all"/>
               </div>
               
               <!-- Glitch Overlay -->
               <div class="absolute inset-0 bg-scanlines opacity-30 pointer-events-none"/>
               
               <!-- Index Badge -->
               <div class="absolute top-2 left-2 bg-black/80 px-2 py-1 border border-cyber-blue/50">
                 <span class="text-[10px] font-mono text-cyber-blue">ID_{{ index + 1 }}</span>
               </div>
            </div>

            <!-- Info Area -->
            <div class="h-1/3 w-full p-4 flex flex-col justify-between bg-black/80 backdrop-blur-sm relative">
              <div class="absolute top-0 right-0 w-4 h-4 border-t border-r border-cyber-yellow opacity-0 group-hover:opacity-100 transition-opacity"/>
              
              <div>
                <h3 class="text-xl md:text-2xl font-black uppercase text-white group-hover:text-cyber-yellow transition-colors truncate">
                  {{ project.name }}
                </h3>
                <span class="text-xs font-mono text-cyber-blue/60 uppercase tracking-widest">{{ project.role }}</span>
              </div>

              <div class="flex justify-between items-end border-t border-white/10 pt-2 mt-2">
                <span class="text-[10px] text-gray-500 font-mono">{{ project.year }}</span>
                <span class="text-[10px] text-cyber-yellow opacity-0 group-hover:opacity-100 transition-opacity animate-pulse">
                  >> INITIALIZE
                </span>
              </div>
            </div>

          </div>
        </div>

      </div>

      <!-- Zoom Progress HUD -->
      <div class="absolute bottom-8 right-8 z-50 font-mono text-xs text-cyber-blue/50 flex flex-col items-end">
        <span>ZOOM_LEVEL: {{ (zoomLevel * 100).toFixed(0) }}%</span>
        <span>TARGET_LOCK: {{ projects?.[0]?.name || 'UNKNOWN' }}</span>
      </div>

    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted, watch } from 'vue';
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
const zoomLevel = ref(1);
const isOpening = ref(false); // Lock to prevent multiple triggers

const currentPokemonVideo = '/pokemon.mp4';

const projects: ProjectItem[] = [
  { name: "PokeMMO Compendium", role: "Lead Developer", year: "2023", color: "#FF6347" },
  { name: "AppMe", role: "Full Stack Developer", year: "2024", color: "#4682B4" },
  { name: "Garaging", role: "Frontend Engineer", year: "2024", color: "#32CD32" },
  { name: "DDM Solutions", role: "Creative Developer", year: "2025", color: "#DA70D6" },
];

// Returns Tailwind classes for scattered positioning
const getScatterClasses = (index: number) => {
  // Index 0 is our TARGET (Center)
  if (index === 0) return 'z-40 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2';
  
  // Others scattered around
  const positions = [
    '', // Placeholder for index 0
    'top-[10%] left-[10%] -rotate-6 z-10',    // Top Left
    'bottom-[15%] right-[10%] rotate-3 z-20', // Bottom Right
    'top-[20%] right-[15%] -rotate-3 z-30',   // Top Right
    'bottom-[20%] left-[15%] rotate-6 z-10',  // Bottom Left (if needed)
  ];
  return positions[index] || 'top-1/2 left-1/2';
};

const open = (project: ProjectItem) => {
  if (isOpening.value) return;
  isOpening.value = true;
  store.openProject(project.name, project.color);
};

// Reset lock when modal closes
watch(() => store.selectedProject, (val) => {
  if (!val) {
     // Small delay to allow scroll back or reset
     setTimeout(() => {
       isOpening.value = false;
       
       // Verify scroll position and reset if still at the end
       if (ScrollTrigger.getAll().length > 0) {
         const st = ScrollTrigger.getAll()[0]; 
         if (st && st.progress > 0.95) {
            // Scroll back slightly to exit the "hot zone" (90% of the distance)
            const scrollPos = st.start + (st.end - st.start) * 0.9;
            window.scrollTo({ top: scrollPos, behavior: 'auto' });
         }
       }
     }, 500);
  }
});

onMounted(() => {
  if (!sectionRef.value || !cardsContainer.value) return;

  const timeline = gsap.timeline({
    scrollTrigger: {
      trigger: sectionRef.value,
      start: "top top",
      end: "+=2500", // Significantly faster zoom
      pin: true,     // Pin the section while scrolling
      scrub: 0.1,    // Balanced scrub
      onUpdate: (self) => {
        zoomLevel.value = 1 + (self.progress * 11);
        
        // Trigger open near the end of the scroll
        if (self.progress > 0.98 && !store.selectedProject && !isOpening.value) {
           const target = projects[0];
           if (target) open(target);
        }
      }
    }
  });

  // Animation: Slow, controlled zoom into the center
  timeline.to(cardsContainer.value, {
    z: 800, 
    ease: "none", 
    duration: 1
  }, 0);

  // Gentle fade out/move aside for other cards
  projectRefs.value.forEach((card, index) => {
    if (index === 0) return; 
    
    const isLeft = index === 1 || index === 4;
    const isTop = index === 1 || index === 3;
    
    // Minimal movement, just enough to clear the center view
    const distanceMult = 0.5; 

    timeline.to(card, {
      xPercent: (isLeft ? -100 : 100) * distanceMult, 
      yPercent: (isTop ? -100 : 100) * distanceMult,
      opacity: 0, 
      rotation: isLeft ? -20 : 20, // Reduced rotation
      ease: "none", 
      duration: 0.8 // Fade out slightly before the end
    }, 0); 
  });
});

onUnmounted(() => {
  ScrollTrigger.getAll().forEach(t => t.kill());
});
</script>

<style scoped>
.perspective-container {
  perspective: 1000px;
}

.transform-style-3d {
  transform-style: preserve-3d;
}

.bg-grid {
  background-size: 50px 50px;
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
  will-change: transform;
}
</style>