<template>
  <section id="projects" class="h-full bg-cyber-black py-20 px-8 pl-20 lg:pl-48 lg:px-16 border-b border-cyber-blue/10 overflow-y-auto custom-scrollbar">
    <!-- Projects List -->
    <div class="flex flex-col">
      <div 
        v-for="(project, name) in projects" 
        :key="name"
        @click="openProject(project)"
        class="project-item reveal-group group relative border-b border-white/5 py-12 md:py-20 cursor-pointer overflow-hidden transition-all duration-500 hover:bg-white/[0.02]"
      >
        <!-- Background Reveal Text (Glitchy) -->
        <div class="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-5 pointer-events-none transition-opacity duration-700">
           <span class="text-[15vw] font-black uppercase tracking-tighter text-white">{{ project.name }}</span>
        </div>

        <div class="relative z-10 flex flex-col md:flex-row md:items-end justify-between gap-8">
          <div class="space-y-4">
            <div class="flex items-center gap-3">
              <span class="font-mono text-cyber-blue text-xs opacity-60">
                <CyberReveal animation="typewriter" :duration="0.5" :auto-trigger="false">[{{ project.year }}]</CyberReveal>
              </span>
              <div class="h-px w-8 bg-cyber-blue/20" />
            </div>
            
            <h3 class="text-4xl md:text-6xl lg:text-8xl font-black uppercase tracking-tighter text-white group-hover:text-cyber-yellow transition-colors duration-300">
              <CyberReveal animation="typewriter" :duration="0.8" :auto-trigger="false">
                {{ project.name }}
              </CyberReveal>
            </h3>
          </div>

          <div class="flex flex-col items-start md:items-end gap-2 md:pb-4">
            <span class="text-xs font-mono text-gray-500 uppercase tracking-widest">
               <CyberReveal animation="typewriter" :duration="0.6" :auto-trigger="false">{{ project.role }}</CyberReveal>
            </span>
            <div class="flex items-center gap-2 group-hover:translate-x-2 transition-transform duration-300">
              <span class="text-[10px] text-cyber-yellow font-black uppercase tracking-[0.2em] opacity-0 group-hover:opacity-100">VIEW_DETAILS</span>
              <svg viewBox="0 0 24 24" class="w-5 h-5 fill-current text-cyber-yellow opacity-0 group-hover:opacity-100" xmlns="http://www.w3.org/2000/svg">
                <path d="M16.172 11L10.808 5.63605L12.2222 4.22183L20 12L12.2222 19.7782L10.808 18.364L16.172 13H4V11H16.172Z" />
              </svg>
            </div>
          </div>
        </div>

        <!-- Animated Line -->
        <div class="absolute bottom-0 left-0 w-0 h-[2px] bg-cyber-yellow transition-all duration-700 ease-out group-hover:w-full" />
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { useProjectStore } from '~/stores/projects';
import CyberReveal from '~/components/cyberpunk/CyberReveal.vue';

const store = useProjectStore();

// We can take the projects directly from the store's details
const projects = {
  "PokeMMO Compendium": {
    name: "PokeMMO Compendium",
    year: "2023",
    role: "Lead Developer",
    color: "#FF6347"
  },
  "AppMe": {
    name: "AppMe",
    year: "2024",
    role: "Full Stack Developer",
    color: "#4682B4"
  },
  "Garaging": {
    name: "Garaging",
    year: "2024",
    role: "Frontend Engineer",
    color: "#32CD32"
  },
  "DDM Solutions": {
    name: "DDM Solutions",
    year: "2025",
    role: "Creative Developer",
    color: "#DA70D6"
  }
};

const openProject = (project: any) => {
  store.openProject(project.name, project.color);
};
</script>

<style scoped>
.custom-scrollbar::-webkit-scrollbar {
  width: 4px;
}

.custom-scrollbar::-webkit-scrollbar-track {
  background: rgba(0, 0, 0, 0.2);
}

.custom-scrollbar::-webkit-scrollbar-thumb {
  background: var(--cyber-yellow);
}
</style>
