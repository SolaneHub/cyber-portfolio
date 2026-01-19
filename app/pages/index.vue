<script setup lang="ts">
import { useUiStore } from '~/stores/ui';
import { useSectionTracking } from '~/composables/useSectionTracking';

const uiStore = useUiStore();

// Track sections for navigation highlighting
useSectionTracking(['about', 'projects']);
</script>

<template>
  <div class="relative w-full bg-cyber-black">
    <!-- About Section -->
    <section id="about">
      <HomeAboutSection />
    </section>
    
    <!-- Projects Section -->
    <section id="projects">
      <ProjectsGallery />
    </section>
  </div>
</template>

<style scoped>
section {
  width: 100%;
}
</style>