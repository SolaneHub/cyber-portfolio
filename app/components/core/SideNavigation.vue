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
    class="border-cyber-blue/20 fixed bottom-0 left-0 z-[100] flex w-full items-center justify-around border-t bg-black/80 px-4 py-3 backdrop-blur-lg lg:hidden"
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
        class="size-1 rounded-full transition-all duration-300"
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
    class="relative hidden size-full flex-col items-start justify-center pl-8 lg:flex"
    aria-label="Desktop Navigation"
  >
    <!-- Vertical Status Line Decor -->
    <div class="via-cyber-blue/20 pointer-events-none absolute left-4 top-0 h-full w-px bg-gradient-to-b from-transparent to-transparent" />

    <div class="relative z-10 flex flex-col gap-12">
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
          class="w-6 text-right font-mono text-[10px] transition-colors duration-300"
          :class="activeSection === item.id ? 'text-cyber-yellow' : 'text-gray-700'"
        >
          0{{ item.index }}
        </span>

        <!-- Diamond Indicator -->
        <div class="relative flex size-4 items-center justify-center">
          <!-- Glow effect for active -->
          <div
            v-if="activeSection === item.id"
            class="bg-cyber-yellow/40 absolute inset-0 animate-pulse blur-md"
          />
          <div
            class="size-2.5 rotate-45 border transition-all duration-500"
            :class="activeSection === item.id
              ? 'bg-cyber-yellow border-cyber-yellow shadow-[0_0_15px_var(--cyber-yellow)] scale-110'
              : 'bg-transparent border-gray-600 group-hover:border-cyber-blue/50'"
          />
        </div>

        <!-- Label -->
        <div class="relative flex h-4 items-center">
          <span
            class="whitespace-nowrap text-[12px] font-black uppercase tracking-[0.2em] transition-all duration-500"
            :class="activeSection === item.id ? 'text-cyber-yellow translate-x-0' : 'text-gray-500 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0'"
          >
            {{ item.label }}
          </span>
        </div>
      </button>
    </div>

    <!-- Rotation Decor -->
    <div class="pointer-events-none absolute left-2 top-[64%] origin-left -rotate-90 whitespace-nowrap">
      <span class="text-cyber-blue/20 font-mono text-[9px] uppercase tracking-[1em]">SYSTEM_INTERFACE_ACTIVE</span>
    </div>
  </nav>
</template>
