<script setup lang="ts">
import { useSectionTracking } from '~/composables/useSectionTracking'

// Track sections for navigation highlighting
useSectionTracking(['about', 'projects', 'passions'])
</script>

<template>
  <div class="relative w-full bg-cyber-black">
    <!-- About Section -->
    <section :id="'about'">
      <HomeAboutSection />
    </section>

    <!-- Projects Section -->
    <section
      :id="'projects'"
      class="pb-96"
    >
      <ProjectsGallery />
    </section>

    <!-- Passions Section -->
    <section :id="'passions'">
      <HomePassionsSection />
    </section>
  </div>
</template>

<style scoped>
section {
  width: 100%;
}
</style>
