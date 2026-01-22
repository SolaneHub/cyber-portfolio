<script setup lang="ts">
import gsap from 'gsap'
import { ScrollToPlugin } from 'gsap/ScrollToPlugin'

gsap.registerPlugin(ScrollToPlugin)

interface NavItem {
  id: string
  label: string
  index: number
}

defineProps<{
  activeSection?: string
}>()

const navItems: NavItem[] = [
  { id: 'about', label: 'About', index: 1 },
  { id: 'projects', label: 'Projects', index: 2 },
  { id: 'passions', label: 'Passions', index: 3 },
  { id: 'contact', label: 'Contact', index: 4 },
]

const scrollTo = (id: string) => {
  if (!import.meta.client) return

  // Check for global Lenis instance
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const lenis = (window as any).lenis
  if (lenis) {
    lenis.scrollTo(`#${id}`, {
      duration: 1.5,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // Same easing as default
    })
  }
  else {
    // Fallback to GSAP
    const scrollContainer = document.getElementById('main-content') || window
    gsap.to(scrollContainer, {
      duration: 1.5,
      scrollTo: { y: `#${id}`, autoKill: false },
      ease: 'power4.inOut',
    })
  }
}
</script>

<template>
  <!-- Mobile Navigation (Bottom Bar) -->
  <nav
    class="lg:hidden fixed bottom-0 left-0 w-full bg-black/80 backdrop-blur-lg border-t border-cyber-blue/20 z-[100] px-4 py-3 flex justify-around items-center"
    aria-label="Mobile Navigation"
  >
    <button
      v-for="item in navItems"
      :key="item.id"
      class="flex flex-col items-center gap-1"
      :aria-label="`Scroll to ${item.label}`"
      :aria-current="activeSection === item.id ? 'page' : undefined"
      @click="scrollTo(item.id)"
    >
      <div
        class="w-1 h-1 rounded-full transition-all duration-300"
        :class="activeSection === item.id ? 'bg-cyber-yellow shadow-[0_0_8px_var(--cyber-yellow)] scale-125' : 'bg-gray-600'"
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
  <nav
    class="hidden lg:flex w-full h-full flex-col justify-center items-start pl-8 relative"
    aria-label="Desktop Navigation"
  >
    <!-- Vertical Status Line Decor -->
    <div class="absolute left-4 top-0 w-[1px] h-full bg-gradient-to-b from-transparent via-cyber-blue/20 to-transparent pointer-events-none" />

    <div class="flex flex-col gap-12 relative z-10">
      <button
        v-for="item in navItems"
        :key="item.id"
        class="group flex items-center gap-6"
        :aria-label="`Scroll to ${item.label}`"
        :aria-current="activeSection === item.id ? 'page' : undefined"
        @click="scrollTo(item.id)"
      >
        <!-- Index number -->
        <span
          class="text-[10px] font-mono transition-colors duration-300 w-6 text-right"
          :class="activeSection === item.id ? 'text-cyber-yellow' : 'text-gray-700'"
        >
          0{{ item.index }}
        </span>

        <!-- Diamond Indicator -->
        <div class="relative flex items-center justify-center w-4 h-4">
          <!-- Glow effect for active -->
          <div
            v-if="activeSection === item.id"
            class="absolute inset-0 bg-cyber-yellow/40 blur-md animate-pulse"
          />
          <div
            class="w-2.5 h-2.5 transition-all duration-500 rotate-45 border"
            :class="activeSection === item.id
              ? 'bg-cyber-yellow border-cyber-yellow shadow-[0_0_15px_var(--cyber-yellow)] scale-110'
              : 'bg-transparent border-gray-600 group-hover:border-cyber-blue/50'"
          />
        </div>

        <!-- Label -->
        <div class="relative h-4 flex items-center">
          <span
            class="text-[12px] font-black uppercase tracking-[0.2em] transition-all duration-500 whitespace-nowrap"
            :class="activeSection === item.id ? 'text-cyber-yellow translate-x-0' : 'text-gray-500 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0'"
          >
            {{ item.label }}
          </span>
        </div>
      </button>
    </div>

    <!-- Rotation Decor -->
    <div class="absolute left-2 top-[64%] -rotate-90 origin-left whitespace-nowrap pointer-events-none">
      <span class="text-[9px] font-mono text-cyber-blue/20 tracking-[1em] uppercase">SYSTEM_INTERFACE_ACTIVE</span>
    </div>
  </nav>
</template>
