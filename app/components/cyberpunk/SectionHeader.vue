<template>
  <div class="fixed top-20 lg:top-32 left-8 pl-12 lg:pl-40 z-40 pointer-events-none">
    <div v-if="currentLabel" class="flex items-center gap-4">
      <div 
        class="w-2 h-2 md:w-3 md:h-3 transition-colors duration-500"
        :class="dotColorClass"
        :style="{ boxShadow: glowColor }"
      />
      <CyberReveal 
        :key="currentLabel"
        animation="typewriter" 
        :duration="0.8" 
        tag="h2" 
        class="text-xs md:text-sm tracking-[0.4em] uppercase font-black cursor-default transition-colors duration-500" 
        :class="textColorClass"
      >
        {{ currentLabel }}
      </CyberReveal>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { useUiStore, type Section } from '~/stores/ui';
import CyberReveal from './CyberReveal.vue';

const uiStore = useUiStore();

const sectionLabels: Partial<Record<Section, string>> = {
  ABOUT: 'IDENTITY_VERIFICATION',
  PROJECTS: 'ARCHIVE_DATA // SELECTED_WORKS',
  SKILLS: 'TECH_STACK',
  CONTACT: 'ESTABLISH_CONNECTION'
};

const currentLabel = computed(() => sectionLabels[uiStore.activeSection]);

const textColorClass = computed(() => {
  switch (uiStore.activeSection) {
    case 'ABOUT':
    case 'PROJECTS':
      return 'text-cyber-yellow';
    case 'SKILLS':
      return 'text-cyber-blue';
    case 'CONTACT':
      return 'text-cyber-red';
    default:
      return 'text-white';
  }
});

const dotColorClass = computed(() => {
  switch (uiStore.activeSection) {
    case 'ABOUT':
    case 'PROJECTS':
      return 'bg-cyber-yellow';
    case 'SKILLS':
      return 'bg-cyber-blue';
    case 'CONTACT':
      return 'bg-cyber-red';
    default:
      return 'bg-white';
  }
});

const glowColor = computed(() => {
  switch (uiStore.activeSection) {
    case 'ABOUT':
    case 'PROJECTS':
      return '0 0 12px #FCEE0A';
    case 'SKILLS':
      return '0 0 12px #00F0FF';
    case 'CONTACT':
      return '0 0 12px #FF003C';
    default:
      return 'none';
  }
});
</script>
