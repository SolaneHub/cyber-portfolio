<template>
  <!-- Mobile Navigation (Bottom Bar) -->
  <nav class="lg:hidden fixed bottom-0 left-0 w-full bg-black/80 backdrop-blur-lg border-t border-cyber-blue/20 z-[100] px-4 py-3 flex justify-around items-center">
    <button 
      v-for="item in navItems" 
      :key="item.id"
      @click="scrollTo(item.id)"
      class="flex flex-col items-center gap-1"
    >
      <div 
        class="w-1 h-1 rounded-full transition-all duration-300"
        :class="activeSection === item.id ? 'bg-cyber-yellow shadow-[0_0_8px_#FCEE0A] scale-125' : 'bg-gray-600'"
      />
      <span 
        class="text-[8px] font-black uppercase tracking-widest transition-colors duration-300"
        :class="activeSection === item.id ? 'text-cyber-yellow' : 'text-gray-500'"
      >
        {{ item.label }}
      </span>
    </button>
  </nav>

  <!-- Desktop Navigation (Fills the 20% aside) -->
  <nav class="hidden lg:flex w-full h-full flex-col justify-center items-center gap-12 relative">
    
    <!-- Vertical Status Line Decor -->
    <div class="absolute left-1/2 top-0 -translate-x-1/2 w-[1px] h-full bg-gradient-to-b from-transparent via-cyber-blue/20 to-transparent pointer-events-none" />

    <div class="flex flex-col gap-10 relative">
      <button 
        v-for="item in navItems" 
        :key="item.id"
        @click="scrollTo(item.id)"
        class="group relative flex items-center justify-center gap-4 w-full"
      >
        <!-- Index number (small) -->
        <span 
          class="text-[8px] font-mono transition-colors duration-300 min-w-[20px] text-right"
          :class="activeSection === item.id ? 'text-cyber-yellow' : 'text-gray-700'"
        >
          0{{ item.index }}
        </span>

        <!-- Indicator Dot/Square -->
        <div class="relative flex items-center justify-center">
          <div 
            v-if="activeSection === item.id"
            class="absolute inset-0 bg-cyber-yellow/40 blur-md animate-pulse"
          />
          <div 
            class="w-2 h-2 transition-all duration-500 rotate-45 border"
            :class="activeSection === item.id 
              ? 'bg-cyber-yellow border-cyber-yellow shadow-[0_0_10px_#FCEE0A] scale-125' 
              : 'bg-transparent border-gray-600 group-hover:border-cyber-blue group-hover:bg-cyber-blue/20'"
          />
        </div>

        <!-- Label (Visible on hover or if active) -->
        <span 
          class="text-[10px] font-black uppercase tracking-[0.3em] transition-all duration-500 whitespace-nowrap min-w-[80px] text-left"
          :class="activeSection === item.id ? 'text-cyber-yellow opacity-100' : 'text-gray-500 opacity-0 group-hover:opacity-100 group-hover:translate-x-1'"
        >
          {{ item.label }}
        </span>
      </button>
    </div>

    <!-- Rotation Decor -->
    <div class="absolute right-16 top-1/2 -translate-y-1/2 -rotate-90 origin-center whitespace-nowrap pointer-events-none">
       <span class="text-[8px] font-mono text-cyber-blue/20 tracking-[1em] uppercase">SYSTEM_INTERFACE_ACTIVE</span>
    </div>
  </nav>
</template>

<script setup lang="ts">
import gsap from 'gsap';
import { ScrollToPlugin } from 'gsap/ScrollToPlugin';

gsap.registerPlugin(ScrollToPlugin);

const props = defineProps<{
  activeSection?: string
}>();

const navItems = [
  { id: 'about', label: 'About', index: 1 },
  { id: 'projects', label: 'Projects', index: 2 },
  { id: 'passions', label: 'Passions', index: 3 }
];

const scrollTo = (id: string) => {
  const scrollContainer = document.getElementById('main-content');
  if (!scrollContainer) return;

  gsap.to(scrollContainer, {
    duration: 1.5,
    scrollTo: { y: `#${id}`, autoKill: false },
    ease: "power4.inOut"
  });
};
</script>