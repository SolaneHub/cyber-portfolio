<script setup lang="ts">
import type { ProjectData } from '~/stores/projects';

defineProps<{
  project: ProjectData;
  index: number;
}>();

const formatIndex = (idx: number) => {
  return (idx + 1).toString().padStart(2, '0');
};
</script>

<template>
  <div class="project-intro-wrapper">
    <!-- Project Header -->
    <div class="project-header relative z-[100] w-full bg-cyber-black pt-20 lg:pt-32 pb-10">
      <div class="absolute left-0 top-12 flex items-center gap-4 z-30">
        <span class="text-[10px] font-mono text-white/30 tracking-widest uppercase">Project_</span>
        <span class="text-xl font-cyber text-cyber-yellow">{{ formatIndex(index) }}</span>
      </div>

      <div class="relative z-20 w-full">
        <h3 class="text-4xl lg:text-7xl font-cyber mb-4 transition-colors duration-500 uppercase tracking-tighter">
          {{ project.name }}
        </h3>
        <div class="flex items-center gap-6 font-mono text-sm lg:text-base tracking-widest text-white/50">
          <span>{{ project.year }}</span>
          <span class="w-12 h-px bg-white/20"></span>
          <span class="uppercase">{{ project.role }}</span>
        </div>
      </div>
    </div>

    <!-- Part 1: Info Body -->
    <div class="project-info-body relative z-10 w-full flex flex-col gap-8 py-20">
      <div 
        class="flex flex-col lg:flex-row gap-4 lg:gap-8 items-start w-full"
        :class="project.name === 'PokeMMO Compendium' ? 'justify-between' : 'justify-start'"
      >
        <div class="relative z-20 w-full lg:w-1/3 shrink-0">
          <p class="project-description-text text-white/40 font-mono text-base lg:text-xl leading-relaxed">
            {{ project.description }}
          </p>
        </div>

        <div 
          class="w-full z-[40]"
          :class="project.name === 'PokeMMO Compendium' ? 'lg:w-[55%]' : 'lg:w-[45%]'"
        >
          <div class="project-image-frame relative aspect-[16/9] overflow-hidden bg-white/5 border border-white/10 shadow-2xl group/img cursor-pointer">
            <img 
              :src="project.image" 
              :alt="project.name"
              class="w-full h-full object-cover grayscale group-hover/img:grayscale-0"
            />
            <div class="absolute inset-0 pointer-events-none opacity-0 group-hover/img:opacity-100 transition-opacity duration-300 overflow-hidden">
              <div class="absolute inset-0 bg-cyber-yellow/10 mix-blend-color-dodge"></div>
              <div class="absolute inset-0 bg-scanlines opacity-30"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
