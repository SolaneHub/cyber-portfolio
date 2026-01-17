<template>
  <section id="skills" class="min-h-screen bg-cyber-black py-20 px-8 pl-20 lg:pl-48 flex flex-col justify-center">
    <div class="max-w-4xl">
      <div class="grid grid-cols-1 md:grid-cols-2 gap-12">
        <div v-for="(category, index) in skills" :key="index" class="reveal-group space-y-6">
          <h3 class="text-2xl font-black text-white uppercase italic border-l-4 border-cyber-blue pl-4">
            <CyberReveal animation="typewriter" :duration="0.6" :auto-trigger="false">
              {{ category.name }}
            </CyberReveal>
          </h3>
          <div class="flex flex-wrap gap-3">
            <span 
              v-for="skill in category.items" 
              :key="skill"
              class="px-3 py-1 bg-cyber-blue/10 border border-cyber-blue/30 text-cyber-blue text-xs font-mono uppercase hover:bg-cyber-blue hover:text-black transition-colors"
            >
              <CyberReveal animation="typewriter" :duration="0.4" :auto-trigger="false">
                {{ skill }}
              </CyberReveal>
            </span>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import CyberReveal from '~/components/cyberpunk/CyberReveal.vue';

const skills = [
  {
    name: "Frontend",
    items: ["Vue 3", "Nuxt 4", "React", "TypeScript", "Tailwind CSS", "GSAP"]
  },
  {
    name: "Backend",
    items: ["Node.js", "Express", "FastAPI", "PostgreSQL", "MongoDB", "Redis"]
  },
  {
    name: "Tools",
    items: ["Git", "Docker", "Figma", "Vite", "Web-GL", "Three.js"]
  },
  {
    name: "Interests",
    items: ["AI Integration", "Shader Development", "UX/UI Design", "Performance Optimization"]
  }
];
</script>

