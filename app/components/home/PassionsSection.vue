<script setup lang="ts">
import { onMounted, onUnmounted, ref, type ComponentPublicInstance } from 'vue'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'
import CyberSection from '~/components/cyberpunk/CyberSection.vue'

gsap.registerPlugin(ScrollTrigger)

const headerRef = ref<HTMLElement | null>(null)
const rootRef = ref<ComponentPublicInstance | null>(null)
const scrambledText = ref('ACCESSING COGNITIVE SUBSYSTEMS...')
const originalText = 'ACCESSING COGNITIVE SUBSYSTEMS...'
let scrambleInterval: ReturnType<typeof setInterval> | null = null

const startScramble = () => {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*()_+'
  const duration = 1500
  const fps = 30
  const interval = 1000 / fps
  const totalFrames = duration / interval
  let frame = 0

  if (scrambleInterval) clearInterval(scrambleInterval)

  scrambleInterval = setInterval(() => {
    frame++
    const progress = frame / totalFrames
    const revealIndex = Math.floor(progress * originalText.length)

    scrambledText.value = originalText
      .split('')
      .map((char, index) => {
        if (index <= revealIndex) return originalText[index]
        return chars[Math.floor(Math.random() * chars.length)]
      })
      .join('')

    if (progress >= 1) {
      scrambledText.value = originalText
      if (scrambleInterval) clearInterval(scrambleInterval)
    }
  }, interval)
}

let ctx: gsap.Context | undefined

onMounted(() => {
  // Use GSAP Context for easy cleanup and scoping
  // rootRef.value is the component instance, so we access $el
  const el = rootRef.value?.$el as HTMLElement | undefined

  if (!el) return

  // Wait for main-content to be ready (Layout mounted)
  const initScrollTrigger = () => {
    const scroller = document.getElementById('main-content')
    if (!scroller) {
      setTimeout(initScrollTrigger, 100)
      return
    }

    ctx = gsap.context(() => {
      // HEADER ENTRANCE
      gsap.from(headerRef.value, {
        y: 40,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: headerRef.value,
          scroller: scroller,
          start: 'top 70%',
          onEnter: () => startScramble(),
        },
      })

      // TITLE MICRO-GLITCH
      gsap.fromTo(
        '.passions-title',
        { x: -2 },
        {
          x: 2,
          duration: 0.08,
          repeat: 4,
          yoyo: true,
          ease: 'steps(1)',
          scrollTrigger: {
            trigger: '.passions-title',
            scroller: scroller,
            start: 'top 75%',
          },
        },
      )

      // CARDS STAGGER
      gsap.from('.passion-card', {
        y: 60,
        opacity: 0,
        duration: 0.6,
        stagger: 0.15,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.passion-card',
          scroller: scroller,
          start: 'top 70%',
        },
      })
    }, el)
  }

  initScrollTrigger()
})
onUnmounted(() => {
  if (scrambleInterval) clearInterval(scrambleInterval)
  ctx?.revert()
})

// 3D HOVER SYSTEM
const onCardEnter = (el: HTMLElement) => {
  const inner = el.querySelector('.card-inner')
  if (!inner) return

  gsap.to(inner, {
    scale: 1.02,
    duration: 0.3,
    ease: 'power2.out',
    overwrite: true,
  })
}

const onCardLeave = (el: HTMLElement) => {
  const inner = el.querySelector('.card-inner')
  if (!inner) return

  gsap.to(inner, {
    rotationX: 0,
    rotationY: 0,
    scale: 1,
    duration: 0.5,
    ease: 'power2.out',
    overwrite: true,
  })
}

const onCardMove = (e: MouseEvent, el: HTMLElement) => {
  const inner = el.querySelector('.card-inner')
  if (!inner) return

  const rect = el.getBoundingClientRect()
  const x = e.clientX - rect.left
  const y = e.clientY - rect.top

  const centerX = rect.width / 2
  const centerY = rect.height / 2

  const rotateX = ((y - centerY) / centerY) * -5 // Max 5 deg rotation
  const rotateY = ((x - centerX) / centerX) * 5

  gsap.to(inner, {
    rotationX: rotateX,
    rotationY: rotateY,
    duration: 0.1,
    ease: 'power1.out',
    overwrite: true,
  })
}

// MICRO-COPY DATA
const items = [
  {
    id: 'games',
    title: 'VIDEO GAMES',
    description:
      'Immersion in digital systems. Exploring mechanics, feedback loops, and interactive narratives that influence how I design user flows.',
  },
  {
    id: 'anime',
    title: 'ANIME',
    description:
      'Visual storytelling and timing. Studying composition, pacing, and motion to translate emotion into UI interactions.',
  },
  {
    id: 'manga',
    title: 'MANGA',
    description:
      'Pure visual structure. Learning composition, contrast, and rhythm through black-and-white storytelling.',
  },
  {
    id: 'tv',
    title: 'TV SERIES',
    description:
      'Long-form narrative systems. Understanding structure, progression, and payoff across complex story arcs.',
  },
]
</script>

<template>
  <CyberSection
    :id="'passions'"
    ref="rootRef"
    custom-class="py-20 overflow-hidden"
  >
    <!-- Header -->
    <div
      ref="headerRef"
      class="passions-header relative z-10 mb-16"
    >
      <h2 class="passions-title font-cyber text-4xl font-black uppercase tracking-tighter text-white md:text-6xl">
        <span class="bg-gradient-to-r from-cyber-blue to-cyber-green bg-clip-text text-transparent">System</span>.<span class="text-cyber-yellow">Passions</span>
      </h2>
      <div class="mt-4 flex items-center gap-4">
        <div class="h-0.5 w-12 bg-cyber-red" />
        <p class="passions-subtitle font-mono text-sm text-white/40 md:text-base">
          // {{ scrambledText }}
        </p>
      </div>
    </div>

    <!-- Content Grid -->
    <div class="relative z-10 grid grid-cols-1 gap-6 pl-4 md:grid-cols-2">
      <div
        v-for="(item, index) in items"
        :key="index"
        class="passion-card perspective-1000 group relative h-64"
        @mouseenter="(e) => onCardEnter(e.currentTarget as HTMLElement)"
        @mouseleave="(e) => onCardLeave(e.currentTarget as HTMLElement)"
        @mousemove="(e) => onCardMove(e, e.currentTarget as HTMLElement)"
      >
        <!-- Card Container -->
        <div class="card-inner transform-style-3d relative size-full transition-all duration-200">
          <!-- Background & Border -->
          <div class="bg-cyber-black/80 group-hover:border-cyber-yellow/80 group-hover:bg-cyber-blue/5 absolute inset-0 border border-white/10 transition-all duration-300 clip-cyber" />

          <!-- Glitch Overlay on Hover (High Quality) -->
          <div class="pointer-events-none absolute inset-0 overflow-hidden opacity-0 transition-opacity duration-300 group-hover:opacity-100">
            <!-- 1. Digital Tint -->
            <div class="bg-cyber-blue/[0.03] absolute inset-0" />
            <!-- 2. Fine Scanlines -->
            <div class="bg-scanlines absolute inset-0 opacity-20" />
            <!-- 3. Animated Scanning Bar -->
            <div class="via-cyber-blue/10 absolute inset-x-0 h-32 animate-scanline bg-gradient-to-b from-transparent to-transparent opacity-50" />
            <!-- 4. Micro Grid -->
            <div
              class="absolute inset-0 opacity-10"
              style="background-image: radial-gradient(circle, var(--cyber-blue) 1px, transparent 1px); background-size: 20px 20px;"
            />
          </div>

          <!-- Content -->
          <div class="pointer-events-none relative z-20 flex h-full flex-col justify-between p-8">
            <!-- Top Row -->
            <div class="flex items-start justify-between">
              <div class="border-cyber-blue/30 transform-style-3d translate-z-20 rounded-sm border bg-cyber-black p-3 transition-colors group-hover:border-cyber-yellow">
                <!-- Icons (Inline SVG) -->
                <svg
                  v-if="item.id === 'games'"
                  xmlns="http://www.w3.org/2000/svg"
                  class="size-8 text-cyber-blue transition-colors group-hover:text-cyber-yellow"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                ><line
                  x1="6"
                  y1="12"
                  x2="10"
                  y2="12"
                /><line
                  x1="8"
                  y1="10"
                  x2="8"
                  y2="14"
                /><path d="M15 13h2" /><path d="M18 11v2" /><rect
                  x="2"
                  y="6"
                  width="20"
                  height="12"
                  rx="2"
                /></svg>
                <svg
                  v-else-if="item.id === 'anime'"
                  xmlns="http://www.w3.org/2000/svg"
                  class="size-8 text-cyber-blue transition-colors group-hover:text-cyber-yellow"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                ><circle
                  cx="12"
                  cy="12"
                  r="10"
                /><polygon points="10 8 16 12 10 16 10 8" /></svg>
                <svg
                  v-else-if="item.id === 'manga'"
                  xmlns="http://www.w3.org/2000/svg"
                  class="size-8 text-cyber-blue transition-colors group-hover:text-cyber-yellow"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                ><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" /><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" /></svg>
                <svg
                  v-else-if="item.id === 'tv'"
                  xmlns="http://www.w3.org/2000/svg"
                  class="size-8 text-cyber-blue transition-colors group-hover:text-cyber-yellow"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                ><rect
                  x="2"
                  y="7"
                  width="20"
                  height="15"
                  rx="2"
                  ry="2"
                /><polyline points="17 2 12 7 7 2" /></svg>
              </div>
              <span class="translate-z-10 font-mono text-2xl font-bold text-white/10 transition-all duration-300 group-hover:text-cyber-yellow group-hover:text-glow-yellow">0{{ index + 1 }}</span>
            </div>

            <!-- Bottom Row -->
            <div class="transform-style-3d translate-z-30">
              <h3 class="mb-2 font-cyber text-2xl font-bold text-white transition-all group-hover:text-cyber-yellow group-hover:text-glow-yellow">
                {{ item.title }}
              </h3>
              <p class="font-mono text-sm leading-relaxed text-white/50 transition-colors group-hover:text-white/80">
                {{ item.description }}
              </p>
            </div>
          </div>

          <!-- Corner Accents -->
          <div class="absolute left-0 top-0 size-2 bg-cyber-blue transition-colors group-hover:bg-cyber-yellow" />
          <div class="absolute bottom-0 right-0 size-2 bg-cyber-blue transition-colors group-hover:bg-cyber-yellow" />
        </div>
      </div>
    </div>

    <!-- Decorative background elements -->
    <div class="pointer-events-none absolute left-0 top-0 size-full opacity-20">
      <div class="absolute left-10 top-10 select-none text-[15vw] font-black uppercase tracking-tighter text-white/5">
        SYSTEM
      </div>
      <div class="absolute bottom-10 right-10 select-none text-right text-[15vw] font-black uppercase tracking-tighter text-white/5">
        PASSIONS
      </div>
    </div>
  </CyberSection>
</template>

<style scoped>
.perspective-1000 {
  perspective: 1000px;
}

.transform-style-3d {
  transform-style: preserve-3d;
}

.translate-z-10 {
  transform: translateZ(20px);
}

.translate-z-20 {
  transform: translateZ(40px);
}

.translate-z-30 {
  transform: translateZ(60px);
}
</style>
