<template>
  <div class="w-full bg-cyber-black">
    <!-- Projects List -->
    <div class="flex flex-col">
      <div v-for="(project, name) in projects" :key="name" class="flex flex-col">
        
        <!-- Project Header Card -->
        <div 
          class="project-item group relative border-b border-white/5 py-12 md:py-24 px-8 pl-20 lg:pl-48 lg:px-16 overflow-hidden transition-all duration-500 hover:bg-white/[0.02]"
        >
          <!-- Background Decor -->
          <div class="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-5 pointer-events-none transition-opacity duration-700">
             <span class="text-[15vw] font-black uppercase tracking-tighter text-white">{{ project.name }}</span>
          </div>

          <div class="relative z-10 flex flex-col md:flex-row md:items-end justify-between gap-8 max-w-7xl mx-auto w-full">
            <div class="space-y-6">
              <div class="flex items-center gap-4">
                <span class="font-mono text-cyber-blue text-sm opacity-60">
                  <CyberReveal animation="typewriter" :duration="0.5">[{{ project.year }}]</CyberReveal>
                </span>
                <div class="h-px w-12 bg-cyber-blue/20" />
                <span class="text-xs font-mono text-gray-500 uppercase tracking-widest">
                   <CyberReveal animation="typewriter" :duration="0.6">{{ project.role }}</CyberReveal>
                </span>
              </div>
              
              <h3 class="text-5xl md:text-7xl lg:text-9xl font-black uppercase tracking-tighter text-white group-hover:text-cyber-yellow transition-colors duration-300 leading-none">
                <CyberReveal animation="typewriter" :duration="0.8">
                  {{ project.name }}
                </CyberReveal>
              </h3>
            </div>

            <div class="flex items-center gap-4 text-cyber-yellow/40 group-hover:text-cyber-yellow transition-colors">
              <span class="text-[10px] font-black uppercase tracking-[0.4em] opacity-0 group-hover:opacity-100 translate-x-4 group-hover:translate-x-0 transition-all duration-500">SCROLL_FOR_INTEL</span>
              <div class="w-12 h-px bg-current scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-right" />
            </div>
          </div>

          <!-- Animated Border Bottom -->
          <div class="absolute bottom-0 left-0 w-0 h-[2px] bg-cyber-yellow transition-all duration-700 ease-out group-hover:w-full" />
        </div>

        <!-- Project Detailed Content (Always Inline) -->
        <ProjectsModal :project="project" />

      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import CyberReveal from '~/components/cyberpunk/CyberReveal.vue';
import ProjectsModal from '~/components/projects/Modal.vue';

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
</script>