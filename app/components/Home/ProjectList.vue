<template>
  <div class="w-full bg-black py-20 md:py-32 px-4 md:px-16 overflow-hidden">
    <div class="max-w-7xl mx-auto">
      <h2 class="text-sm font-mono uppercase tracking-[0.2em] text-gray-500 mb-20">
        Selected Works ({{ projects.length }})
      </h2>

      <div class="flex flex-col border-t border-white/10">
        <div 
          v-for="(project, index) in projects" 
          :key="index"
          @mouseenter="onHover(index, $event)"
          @mouseleave="onLeave(index)"
          @mousemove="onMove($event)"
          @click="open(project)"
          class="project-item group relative flex flex-col md:flex-row justify-between items-start md:items-center py-6 md:py-12 border-b border-white/10 cursor-pointer transition-colors hover:bg-white/5"
        >
          <div class="flex items-center gap-8 z-10 w-full md:w-auto">
            <span class="text-sm font-mono text-gray-500">0{{ index + 1 }}</span>
            <h3 class="text-3xl md:text-8xl font-bold uppercase tracking-tighter transition-transform group-hover:translate-x-4 duration-500 break-words flex-1 md:flex-none">
              {{ project.name }}
            </h3>
          </div>
          
          <div class="flex flex-col items-end gap-2 mt-4 md:mt-0 z-10 text-right">
            <span class="text-xl md:text-2xl font-light text-gray-400">{{ project.role }}</span>
            <span class="text-sm font-mono text-gray-500 uppercase">{{ project.year }}</span>
          </div>

          <!-- Hover Image Reveal (The Awwwards Secret Sauce) -->
          <div 
            :ref="el => imageRefs[index] = el"
            class="hidden md:block absolute pointer-events-none w-[400px] h-[250px] overflow-hidden rounded-sm opacity-0 scale-50 z-20 transition-opacity duration-300"
            style="top: 50%; left: 50%; transform: translate(-50%, -50%) rotate(-5deg);"
          >
            <div 
              class="w-full h-full bg-cover bg-center transition-transform duration-700 ease-out scale-125 group-hover:scale-100"
              :style="{ backgroundColor: project.color, backgroundImage: `linear-gradient(45deg, ${project.color}88, #000000)` }"
            >
               <!-- Future: Replace with actual project screenshot -->
               <div class="w-full h-full flex items-center justify-center text-4xl font-bold text-white/20">
                 {{ project.name }}
               </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { useProjectStore } from '~/stores/projectStore';
import gsap from 'gsap';

const store = useProjectStore();
const imageRefs = ref<any[]>([]);

const projects = [
  { name: "PokeMMO Compendium", role: "Lead Developer", year: "2023", color: "#FF6347" },
  { name: "AppMe", role: "Full Stack Developer", year: "2024", color: "#4682B4" },
  { name: "Garaging", role: "Frontend Engineer", year: "2024", color: "#32CD32" },
  { name: "DDM Solutions", role: "Creative Developer", year: "2025", color: "#DA70D6" },
];

const open = (project: any) => {
  store.openProject(project.name, project.color);
};

// GSAP Animations for Mouse Move
let currentX = 0;
let currentY = 0;

const onHover = (index: number, e: MouseEvent) => {
  const el = imageRefs.value[index];
  if (!el) return;

  gsap.to(el, {
    opacity: 1,
    scale: 1,
    rotate: -5,
    duration: 0.6,
    ease: "power3.out"
  });
};

const onLeave = (index: number) => {
  const el = imageRefs.value[index];
  if (!el) return;

  gsap.to(el, {
    opacity: 0,
    scale: 0.5,
    rotate: 5,
    duration: 0.4,
    ease: "power3.in"
  });
};

const onMove = (e: MouseEvent) => {
  // We apply the movement to all image containers, but only the visible one matters
  imageRefs.value.forEach((el) => {
    if (!el) return;
    
    // Smooth follow cursor with offset
    gsap.to(el, {
      left: e.clientX,
      top: e.clientY,
      duration: 0.8,
      ease: "power2.out"
    });
  });
};

onMounted(() => {
  // Reveal items on scroll
  gsap.from(".project-item", {
    scrollTrigger: {
      trigger: ".project-item",
      start: "top bottom-=100",
      toggleActions: "play none none none"
    },
    y: 100,
    opacity: 0,
    stagger: 0.15,
    duration: 1.2,
    ease: "power4.out"
  });
});
</script>

<style scoped>
.project-item:hover h3 {
  -webkit-text-stroke: 1px white;
  color: transparent;
}
</style>
