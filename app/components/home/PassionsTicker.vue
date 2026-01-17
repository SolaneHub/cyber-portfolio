<template>
  <div class="w-full bg-cyber-black border-y border-cyber-yellow/20 overflow-hidden py-4 md:py-8 relative select-none font-cyber">
    
    <!-- Background Glow -->
    <div class="absolute inset-0 bg-cyber-yellow/5 pointer-events-none"/>

    <!-- Scrolling Content Wrapper -->
    <div class="flex whitespace-nowrap animate-marquee w-max">
      
      <!-- Repeat content twice for seamless loop -->
      <div v-for="i in 2" :key="i" class="flex items-center gap-12 md:gap-24 px-6 min-w-full flex-shrink-0">
        <span 
          v-for="(passion, index) in passions" 
          :key="index" 
          class="flex items-center gap-12 md:gap-24"
        >
          <span 
            class="text-[clamp(1.5rem,6vw,4.5rem)] font-black uppercase tracking-tighter text-transparent stroke-cyber hover:text-cyber-yellow hover:text-glow-yellow transition-all duration-300 cursor-default"
          >
            {{ passion }}
          </span>
          <!-- Cyberpunk Separator -->
          <span class="text-cyber-blue font-black text-xl md:text-3xl opacity-70 animate-pulse">
            //
          </span>
        </span>
      </div>

    </div>

    <!-- Scanline Overlay for this section -->
    <div class="absolute inset-0 pointer-events-none bg-scanlines opacity-20"/>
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
.stroke-cyber {
  -webkit-text-stroke: 1.5px rgba(255, 255, 255, 0.4);
}

.text-glow-yellow {
  text-shadow: 0 0 15px rgba(252, 238, 10, 0.6);
}

.bg-scanlines {
  background: linear-gradient(
    to bottom,
    transparent 50%,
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
