<template>
  <section id="skills" class="min-h-screen bg-cyber-black py-20 px-8 pl-20 lg:pl-48 flex flex-col justify-center">
    <div class="max-w-4xl">
      <div class="flex items-center gap-4 mb-12">
        <div class="w-2 h-2 bg-cyber-blue shadow-[0_0_12px_#00F0FF]" />
        <h2 class="text-xs md:text-sm tracking-[0.4em] text-cyber-blue uppercase font-black">TECH_STACK</h2>
      </div>
      
      <div class="grid grid-cols-1 md:grid-cols-2 gap-12">
        <div v-for="(category, index) in skills" :key="index" class="space-y-6">
          <h3 class="text-2xl font-black text-white uppercase italic border-l-4 border-cyber-blue pl-4">
            {{ category.name }}
          </h3>
          <div class="flex flex-wrap gap-3">
            <span 
              v-for="skill in category.items" 
              :key="skill"
              class="px-3 py-1 bg-cyber-blue/10 border border-cyber-blue/30 text-cyber-blue text-xs font-mono uppercase hover:bg-cyber-blue hover:text-black transition-colors"
            >
              {{ skill }}
            </span>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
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
