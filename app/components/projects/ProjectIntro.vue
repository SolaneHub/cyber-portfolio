<script setup lang="ts">
import { ref, onMounted, onUnmounted, nextTick } from 'vue'
import type { ProjectData } from '~/stores/projects'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

defineProps<{
  project: ProjectData
  index: number
}>()

const isFullscreen = ref(false)
const techContainerRef = ref<HTMLElement | null>(null)
const imageContainerRef = ref<HTMLElement | null>(null)
const scanlinesRef = ref<HTMLElement | null>(null)
let ctx: gsap.Context

const formatIndex = (idx: number) => {
  return (idx + 1).toString().padStart(2, '0')
}

const toggleFullscreen = (value: boolean) => {
  isFullscreen.value = value
  if (value) {
    document.body.style.overflow = 'hidden'
  }
  else {
    document.body.style.overflow = ''
  }
}

onMounted(async () => {
  await nextTick()

  if (techContainerRef.value || imageContainerRef.value) {
    ctx = gsap.context(() => {
      // Tech Capsules Animation
      if (techContainerRef.value) {
        const capsules = techContainerRef.value.querySelectorAll('.tech-capsule')
        gsap.fromTo(capsules,
          {
            x: -30,
            opacity: 0,
          },
          {
            scrollTrigger: {
              trigger: techContainerRef.value,
              start: 'top 75%',
              toggleActions: 'play none none reverse',
            },
            x: 0,
            opacity: 1,
            duration: 0.5,
            stagger: 0.05,
            ease: 'power2.out',
          },
        )

        // Hover Animations
        capsules.forEach((capsule) => {
          const dot = capsule.querySelector('.tech-dot')

          // Ensure CSS animation takes precedence immediately
          if (dot) gsap.set(dot, { clearProps: 'opacity' })

          const hoverIn = () => {
            gsap.to(capsule, {
              y: -4,
              borderColor: 'rgba(0, 240, 255, 0.6)',
              backgroundColor: 'rgba(0, 240, 255, 0.1)',
              duration: 0.2,
              ease: 'power2.out',
            })
            if (dot) {
              gsap.to(dot, {
                backgroundColor: '#00F0FF',
                scale: 1.5,
                boxShadow: '0 0 8px #00F0FF',
                duration: 0.2,
                overwrite: true,
              })
            }
          }

          const hoverOut = () => {
            gsap.to(capsule, {
              y: 0,
              borderColor: 'rgba(255, 255, 255, 0.1)',
              backgroundColor: 'rgba(255, 255, 255, 0.05)',
              duration: 0.2,
              ease: 'power2.out',
            })
            if (dot) {
              gsap.to(dot, {
                backgroundColor: 'rgba(0, 240, 255, 0.5)',
                scale: 1,
                boxShadow: 'none',
                duration: 0.2,
                overwrite: true,
                clearProps: 'opacity', // return control to CSS
              })
            }
          }

          capsule.addEventListener('mouseenter', hoverIn)
          capsule.addEventListener('mouseleave', hoverOut)
        })
      }

      // Glitch Image Animation (Cyberpunk BD Tuning Effect)
      if (imageContainerRef.value) {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: imageContainerRef.value,
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          },
        })

        // 1. Initial burst (Thin bright line stretching out + Heavy Static)
        tl.fromTo(imageContainerRef.value,
          {
            opacity: 0,
            scaleY: 0.02,
            scaleX: 1.1,
            filter: 'brightness(10) grayscale(1) contrast(5)', // Pure white/static look
            transformOrigin: 'center center',
          },
          {
            opacity: 1,
            scaleY: 1,
            scaleX: 1,
            duration: 0.8,
            ease: 'power3.out',
          },
        )

        // Static Noise Pulse (if ref exists)
        if (scanlinesRef.value) {
          tl.fromTo(scanlinesRef.value,
            { opacity: 0 },
            { opacity: 0.5, duration: 0.1, yoyo: true, repeat: 4 },
            '<', // Start with previous
          )
        }

        // 2. The "Tuning" Glitches (Signal stabilizing)
        tl.to(imageContainerRef.value, {
          x: -10,
          filter: 'brightness(2) grayscale(1) contrast(2)', // B&W High Contrast
          duration: 0.1,
        }, '-=0.4')
          .to(imageContainerRef.value, {
            x: 10,
            filter: 'brightness(1.5) grayscale(0.8) hue-rotate(-45deg)', // Mostly B&W still
            duration: 0.1,
          })
          .to(imageContainerRef.value, {
            x: -5,
            filter: 'brightness(1.2) grayscale(0.4)', // Color starting to bleed in
            duration: 0.1,
          })
          .to(imageContainerRef.value, {
            x: 0,
            filter: 'brightness(1) grayscale(0) contrast(1)', // Clean
            duration: 0.1,
          })

        // 3. Final snap
          .set(imageContainerRef.value, { clearProps: 'transform,filter,scale,opacity,transformOrigin' })

        if (scanlinesRef.value) {
          tl.to(scanlinesRef.value, { opacity: 0.1, duration: 0.2 }, '-=0.1') // Return to base scanline opacity
        }
      }
    }, techContainerRef.value || document.body) // Scope to body if techContainer is missing to capture both
  }
})

onUnmounted(() => {
  if (ctx) ctx.revert()
})
</script>

<template>
  <div class="project-intro-wrapper">
    <!-- Project Header -->
    <div class="project-header relative z-[900] w-full bg-transparent pt-20 lg:pt-32 pb-10">
      <div class="absolute left-0 top-12 flex items-center gap-4 z-30">
        <span class="text-[10px] font-mono text-white/30 tracking-widest uppercase">Project_</span>
        <span class="text-xl font-cyber text-cyber-yellow">{{ formatIndex(index) }}</span>
      </div>

      <div class="relative z-20 w-full">
        <h3 class="text-4xl lg:text-7xl font-cyber mb-4 transition-colors duration-500 uppercase tracking-tighter">
          {{ project.name }}
        </h3>
        <div class="flex items-center gap-6 font-mono text-sm lg:text-base tracking-widest text-white/50">
          <span>{{ project.year }}</span>
          <span class="w-12 h-px bg-white/20" />
          <span class="uppercase">{{ project.role }}</span>
        </div>
      </div>
    </div>

    <!-- Part 1: Info Body -->
    <div class="project-info-body relative z-10 w-full flex flex-col gap-8 pt-20 pb-40 lg:pb-60">
      <div class="flex flex-col lg:flex-row gap-4 lg:gap-8 items-start w-full justify-between">
        <div class="relative z-20 w-full lg:w-1/3 shrink-0">
          <p class="project-description-text text-white/40 font-mono text-base lg:text-xl leading-relaxed mb-8">
            {{ project.description }}
          </p>

          <!-- Tech Capsules -->
          <div
            ref="techContainerRef"
            class="flex flex-wrap gap-2 pt-4 border-t border-white/5"
          >
            <div
              v-for="tech in project.technologies"
              :key="tech"
              class="tech-capsule group/tech opacity-0 relative px-3 py-1 bg-white/5 border border-white/10 transition-colors duration-300 overflow-hidden cursor-crosshair"
            >
              <!-- Hover background animation -->
              <div class="absolute inset-0 bg-cyber-blue/10 translate-y-full group-hover/tech:translate-y-0 transition-transform duration-300" />

              <div class="relative flex items-center gap-2">
                <div class="tech-dot tech-dot-pulse w-1 h-1 bg-cyber-blue" />
                <span class="text-[10px] font-mono text-white/60 group-hover:text-white uppercase tracking-wider">
                  {{ tech }}
                </span>
              </div>
            </div>
          </div>
        </div>

        <div class="w-full z-[40] lg:w-[55%]">
          <!-- Polaroid Frame Design -->
          <div
            ref="imageContainerRef"
            class="relative p-3 bg-white/5 backdrop-blur-sm border-2 border-white/10 shadow-[0_0_50px_rgba(0,0,0,0.8)] group/frame transition-colors duration-300 w-full clip-cyber-polaroid"
          >
            <!-- Tech Header -->
            <div class="absolute top-0 left-0 w-full h-1 bg-cyber-yellow/50" />
            <div class="w-full flex justify-between items-center mb-2 px-1">
              <span class="text-[8px] font-mono text-white/40 tracking-widest uppercase">Main_Asset_01</span>
              <div class="flex gap-1">
                <div class="w-1 h-1 bg-cyber-red animate-pulse" />
                <div class="w-1 h-1 bg-cyber-blue" />
              </div>
            </div>

            <!-- Photo Area -->
            <div
              class="cyber-image-hover project-image-frame relative aspect-video overflow-hidden bg-black border border-white/10 cursor-pointer group/image"
              @click="toggleFullscreen(true)"
            >
              <img
                :src="project.image"
                :alt="project.name"
                class="w-full h-full object-cover"
              >

              <!-- MAXIMIZE OVERLAY (Icon) -->
              <div class="absolute inset-0 flex items-center justify-center pointer-events-none opacity-0 group-hover/image:opacity-100 transition-opacity duration-300 z-30">
                <div class="bg-black/60 backdrop-blur-md border border-cyber-blue p-2 flex items-center gap-2 transform scale-90 group-hover/image:scale-100 transition-transform duration-300">
                  <div class="w-4 h-4 border-t-2 border-l-2 border-cyber-blue" />
                  <span class="font-mono text-[10px] text-cyber-blue tracking-[0.2em]">VIEW_FILE</span>
                  <div class="w-4 h-4 border-b-2 border-r-2 border-cyber-blue" />
                </div>
              </div>

              <!-- Scanline Overlay -->
              <div
                ref="scanlinesRef"
                class="absolute inset-0 bg-scanlines opacity-10 pointer-events-none"
              />
              <!-- Corner Markers -->
              <div class="absolute top-2 left-2 w-2 h-2 border-t border-l border-white/50" />
              <div class="absolute bottom-2 right-2 w-2 h-2 border-b border-r border-white/50" />
            </div>

            <!-- Polaroid Caption Area -->
            <div class="mt-3 px-1 pb-2">
              <div class="flex justify-between items-end border-b border-white/10 pb-1 mb-1">
                <span class="text-xs font-cyber text-white tracking-wide uppercase">{{ project.name }} // OVERVIEW</span>
                <span class="text-[8px] font-mono text-cyber-blue">NIGHT_CITY_DB</span>
              </div>
              <p class="text-[8px] font-mono text-white/50 leading-tight">
                TYPE: PROJECT_THUMBNAIL // AUTH: {{ project.role }}<br>
                STATUS: DEPLOYED // YEAR: {{ project.year }}
              </p>
            </div>

            <!-- Decorative Elements -->
            <div class="absolute -bottom-1 -right-1 w-4 h-4 bg-cyber-yellow clip-corner-br" />
          </div>
        </div>
      </div>
    </div>

    <!-- FULLSCREEN MODAL -->
    <Teleport to="body">
      <Transition name="cyber-modal">
        <div
          v-if="isFullscreen"
          class="fixed inset-0 z-[10000] bg-cyber-black/98 flex flex-col items-center justify-center px-4 lg:px-6"
          @click.self="toggleFullscreen(false)"
        >
          <!-- Background Decoration -->
          <div class="absolute inset-0 bg-scanlines opacity-10 pointer-events-none" />

          <!-- Close Button (Sleek Neon Red Style) -->
          <button
            class="absolute top-6 right-6 lg:top-8 lg:right-8 flex items-center gap-3 group z-50"
            @click="toggleFullscreen(false)"
          >
            <div class="flex flex-col items-end">
              <span class="text-[10px] font-mono text-cyber-red tracking-[0.3em] opacity-50 group-hover:opacity-100 transition-opacity">DISCONNECT</span>
              <span class="text-[8px] font-mono text-white/20">ESC_TO_EXIT</span>
            </div>
            <div class="relative w-12 h-12 flex items-center justify-center bg-black border border-cyber-red/30 group-hover:border-cyber-red transition-all duration-300 group-hover:shadow-[0_0_15px_rgba(255,0,60,0.4)]">
              <!-- Animated background bars -->
              <div class="absolute inset-0 flex flex-col justify-between p-1 opacity-20 group-hover:opacity-40">
                <div class="w-full h-[1px] bg-cyber-red" />
                <div class="w-full h-[1px] bg-cyber-red" />
              </div>
              <!-- The X -->
              <div class="relative w-6 h-6">
                <div class="absolute top-1/2 left-0 w-full h-0.5 bg-cyber-red rotate-45 group-hover:scale-110 transition-transform" />
                <div class="absolute top-1/2 left-0 w-full h-0.5 bg-cyber-red -rotate-45 group-hover:scale-110 transition-transform" />
              </div>
            </div>
          </button>

          <!-- Main Image Container (Wider) -->
          <div class="relative w-full h-full max-w-[95vw] bg-black/40 flex items-center justify-center group/viewer border-y border-white/5">
            <!-- Dynamic Scanline frame -->
            <div class="absolute inset-0 border-x border-white/5 pointer-events-none" />

            <!-- Animated Corner Brackets -->
            <div class="absolute top-0 left-0 w-16 h-16 border-t border-l border-cyber-blue opacity-30 group-hover/viewer:opacity-100 transition-all" />
            <div class="absolute bottom-0 right-0 w-16 h-16 border-b border-r border-cyber-blue opacity-30 group-hover/viewer:opacity-100 transition-all" />

            <img
              :src="project.image"
              class="w-full h-full object-contain relative z-0"
            >

            <!-- Technical HUD overlay -->
            <div class="absolute bottom-4 left-6 flex items-center gap-6">
              <div class="flex flex-col">
                <span class="text-[10px] font-mono text-cyber-blue tracking-widest uppercase">Buffer_Stream</span>
                <span class="text-[8px] font-mono text-white/30">STATUS: STABLE_CONNECTION</span>
              </div>
              <div class="h-8 w-[1px] bg-white/10" />
              <div class="flex flex-col">
                <span class="text-[10px] font-mono text-cyber-yellow tracking-widest uppercase">{{ project.name }}</span>
                <span class="text-[8px] font-mono text-white/30">ID: {{ (index + 1).toString().padStart(4, '0') }} // NIGHT_CITY_INTERNAL</span>
              </div>
            </div>
          </div>
        </div>
      </Transition>
    </Teleport>
  </div>
</template>

<style scoped>
.cyber-modal-enter-active,
.cyber-modal-leave-active {
  transition: opacity 0.3s ease, transform 0.3s cubic-bezier(0.19, 1, 0.22, 1);
}

.cyber-modal-enter-from,
.cyber-modal-leave-to {
  opacity: 0;
  transform: scale(0.95);
  filter: blur(10px);
}

.tech-dot-pulse {
  animation: cyber-pulse 1.5s cubic-bezier(0.4, 0, 0.6, 1) infinite;
}

/* Pause animation and force visibility on group hover (capsule hover) */
.group\/tech:hover .tech-dot-pulse {
  animation-play-state: paused;
  opacity: 1 !important;
}

@keyframes cyber-pulse {
  0%, 100% {
    opacity: 1;
  }
  50% {
    opacity: 0.3;
  }
}
</style>
