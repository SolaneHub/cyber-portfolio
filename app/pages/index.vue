<script setup lang="ts">
import { useSectionTracking } from '~/composables/useSectionTracking'

// Track sections for navigation highlighting
useSectionTracking(['about', 'projects', 'passions', 'contact'])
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
      class="pb-20"
    >
      <ProjectsGallery />
    </section>

    <!-- Passions Section -->
    <section :id="'passions'">
      <HomePassionsSection />
    </section>

    <!-- Contact Section -->
    <section :id="'contact'">
      <HomeContactSection />
    </section>
  </div>
</template>

<style scoped>
section {
  width: 100%;
}
</style>
