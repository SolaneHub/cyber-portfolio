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

  <!-- Desktop Floating Navigation (Left Center) -->
  <nav class="hidden lg:flex fixed left-8 top-1/2 -translate-y-1/2 flex-col gap-12 z-50 p-4">
    
    <!-- Vertical Status Line Decor -->
    <div class="absolute left-1/2 top-0 -translate-x-1/2 w-[1px] h-full bg-gradient-to-b from-transparent via-cyber-blue/20 to-transparent pointer-events-none" />

    <div class="flex flex-col gap-10 relative">
      <button 
        v-for="item in navItems" 
        :key="item.id"
        @click="scrollTo(item.id)"
        class="group relative flex items-center"
      >
        <!-- Label (Visible on hover or if active) -->
        <span 
          class="absolute left-12 text-[10px] font-black uppercase tracking-[0.3em] transition-all duration-500 whitespace-nowrap pointer-events-none"
          :class="activeSection === item.id ? 'text-cyber-yellow opacity-100 translate-x-0' : 'text-gray-500 opacity-0 -translate-x-4 group-hover:opacity-100 group-hover:translate-x-2'"
        >
          {{ item.label }}
        </span>

        <!-- Indicator Dot/Square -->
        <div class="relative flex items-center justify-center">
          <!-- Active Glow -->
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

        <!-- Index number (small) -->
        <span 
          class="absolute -left-8 text-[8px] font-mono transition-colors duration-300"
          :class="activeSection === item.id ? 'text-cyber-yellow' : 'text-gray-700'"
        >
          0{{ item.index }}
        </span>
      </button>
    </div>

    <!-- Rotation Decor -->
    <div class="absolute -left-12 top-1/2 -translate-y-1/2 -rotate-90 origin-center whitespace-nowrap pointer-events-none">
       <span class="text-[8px] font-mono text-cyber-blue/30 tracking-[1em] uppercase">SYSTEM_INTERFACE_ACTIVE</span>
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
  { id: 'skills', label: 'Skills', index: 3 },
  { id: 'contact', label: 'Contact', index: 4 }
];

const scrollTo = (id: string) => {
  const item = navItems.find(n => n.id === id);
  if (!item) return;
  
  const targetScroll = (item.index - 1) * window.innerHeight;
  
  gsap.to(window, {
    duration: 1.5,
    scrollTo: { y: targetScroll, autoKill: false },
    ease: "power4.inOut"
  });
};
</script>