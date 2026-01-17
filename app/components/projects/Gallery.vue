<template>
  <section id="projects" class="min-h-screen bg-cyber-black py-20 px-8 pl-20 lg:pl-48 lg:px-16 border-b border-cyber-blue/10">
    <!-- Section Header -->
    <div class="flex items-center gap-4 mb-16">
      <div class="w-2 h-2 bg-cyber-yellow shadow-[0_0_12px_#FCEE0A]" />
      <h2 class="text-xs md:text-sm tracking-[0.4em] text-cyber-yellow uppercase font-black">ARCHIVE_DATA // SELECTED_WORKS</h2>
    </div>

    <!-- Projects List -->
    <div class="flex flex-col">
      <div 
        v-for="(project, name) in projects" 
        :key="name"
        @click="openProject(project)"
        class="group relative border-b border-white/5 py-12 md:py-20 cursor-pointer overflow-hidden transition-all duration-500 hover:bg-white/[0.02]"
      >
        <!-- Background Reveal Text (Glitchy) -->
        <div class="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-5 pointer-events-none transition-opacity duration-700">
           <span class="text-[15vw] font-black uppercase tracking-tighter text-white">{{ project.name }}</span>
        </div>

        <div class="relative z-10 flex flex-col md:flex-row md:items-end justify-between gap-8">
          <div class="space-y-4">
            <div class="flex items-center gap-3">
              <span class="font-mono text-cyber-blue text-xs opacity-60">[{{ project.year }}]</span>
              <div class="h-px w-8 bg-cyber-blue/20" />
            </div>
            
            <h3 class="text-4xl md:text-6xl lg:text-8xl font-black uppercase tracking-tighter text-white group-hover:text-cyber-yellow transition-colors duration-300">
              {{ project.name }}
            </h3>
          </div>

          <div class="flex flex-col items-start md:items-end gap-2 md:pb-4">
            <span class="text-xs font-mono text-gray-500 uppercase tracking-widest">{{ project.role }}</span>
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
/* Custom animations if needed */
</style>
