<template>
  <div class="w-full bg-black border-y border-[#FCEE0A]/30 overflow-hidden py-4 md:py-6 relative select-none">
    
    <!-- Background Glow -->
    <div class="absolute inset-0 bg-[#FCEE0A]/5 pointer-events-none"></div>

    <!-- Scrolling Content Wrapper -->
    <div class="flex whitespace-nowrap animate-marquee w-max">
      
      <!-- Repeat content twice for seamless loop -->
      <div v-for="i in 2" :key="i" class="flex items-center gap-8 md:gap-12 px-6 min-w-full flex-shrink-0">
        <span 
          v-for="(passion, index) in passions" 
          :key="index" 
          class="flex items-center gap-8 md:gap-12"
        >
          <span class="text-2xl md:text-5xl font-bold uppercase tracking-tighter text-transparent stroke-text hover:text-[#FCEE0A] hover:stroke-none transition-colors duration-300 cursor-default">
            {{ passion }}
          </span>
          <!-- Cyberpunk Separator -->
          <span class="text-cyan-500 font-mono text-xl opacity-70">
            //
          </span>
        </span>
      </div>

    </div>

    <!-- Scanline Overlay for this section -->
    <div class="absolute inset-0 pointer-events-none bg-scanlines opacity-10"></div>
  </div>
</template>

<script setup lang="ts">
const passions = [
  "Cyberpunk 2077",
  "Evangelion",
  "Berserk",
  "Ghost in the Shell",
  "Akira",
  "Serial Experiments Lain",
  "NieR: Automata",
  "Cowboy Bebop",
  "Creative Coding",
  "Vue.js",
  "Blender"
];
</script>

<style scoped>
.stroke-text {
  -webkit-text-stroke: 1px rgba(255, 255, 255, 0.8);
}

.bg-scanlines {
  background: linear-gradient(
    to bottom,
    rgba(0, 0, 0, 0) 50%,
    rgba(0, 0, 0, 0.5) 50%
  );
  background-size: 100% 4px;
}

@keyframes marquee {
  0% { transform: translateX(0); }
  100% { transform: translateX(-50%); }
}

.animate-marquee {
  animation: marquee 30s linear infinite;
}

/* Pause on hover for readability */
.animate-marquee:hover {
  animation-play-state: paused;
}
</style>
