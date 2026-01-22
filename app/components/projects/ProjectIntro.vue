<script setup lang="ts">
import { ref, onMounted, onUnmounted, nextTick, computed } from 'vue'
import type { ProjectData } from '~/stores/projects'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const props = defineProps<{
  project: ProjectData
  index: number
}>()

const techContainerRef = ref<HTMLElement | null>(null)
const imageContainerRef = ref<HTMLElement | null>(null)
const selectedIndex = ref<number | null>(null)
let ctx: gsap.Context

const allImages = computed(() => {
  const imgs = []
  if (props.project.image) imgs.push(props.project.image)
  if (props.project.gallery) imgs.push(...props.project.gallery)
  return imgs
})

const captions = [
  'MAIN_VIEW',
  'DETAILS',
  'FEATURES',
  'ANALYTICS',
  'SYSTEM',
]

const formatIndex = (idx: number) => {
  return (idx + 1).toString().padStart(2, '0')
}

const toggleFullscreen = (index: number | null) => {
  selectedIndex.value = index
  if (index !== null) {
    document.body.style.overflow = 'hidden'
  }
  else {
    document.body.style.overflow = ''
  }
}

onMounted(async () => {
  await nextTick()

  if (!techContainerRef.value && !imageContainerRef.value) return

  const initAnimations = () => {
    const scroller = document.getElementById('main-content')
    if (!scroller) {
      setTimeout(initAnimations, 100)
      return
    }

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
              scroller: scroller,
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
                clearProps: 'opacity',
              })
            }
          }

          capsule.addEventListener('mouseenter', hoverIn)
          capsule.addEventListener('mouseleave', hoverOut)
        })
      }

      // STACK ANIMATION
      if (imageContainerRef.value && allImages.value.length > 0) {
        const section = imageContainerRef.value.closest('.project-intro-wrapper') || imageContainerRef.value
        const frames = gsap.utils.toArray<HTMLElement>(imageContainerRef.value.querySelectorAll('.gallery-frame'))
        const linksContainer = imageContainerRef.value.querySelector('.links-container')

        frames.forEach((frame, i) => {
          if (i > 0) {
            gsap.set(frame, { yPercent: 250, opacity: 0 })
          }
          else {
            gsap.set(frame, {
              yPercent: 0,
              opacity: 0,
              scale: 0.95,
            })
            // Image inside: Off (Black and clipped to center)
            const img = frame.querySelector('img')
            const iris = frame.querySelector('.project-reveal-iris')
            if (img) {
              gsap.set(img, {
                filter: 'brightness(1) grayscale(0) contrast(1)',
                clipPath: 'inset(50%)',
              })
            }
            if (iris) {
              gsap.set(iris, {
                clipPath: 'inset(50%)',
                opacity: 1,
              })
            }
          }
        })

        if (linksContainer) {
          gsap.set(linksContainer, { opacity: 0, yPercent: 100, pointerEvents: 'none' })
        }

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            scroller: scroller,
            pin: true,
            pinType: 'transform',
            start: 'top top',
            end: `+=${(frames.length + 3) * 45}%`,
            scrub: 0.5,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            refreshPriority: 1,
          },
        })

        // MOBILE OPTIMIZATION: Clear space by moving description away (only on mobile)
        if (window.innerWidth < 1025) {
          const infoColumn = section.querySelector('.project-description-text')?.parentElement

          if (infoColumn) {
            tl.to(infoColumn, {
              y: -100,
              opacity: 0,
              duration: 0.5,
              ease: 'power2.inOut',
            }, 0)

            // Since we have an aspect-ratio wrapper, we move the container up to occupy the space where text was
            tl.to(imageContainerRef.value, {
              y: -200,
              duration: 0.5,
              ease: 'power2.inOut',
            }, 0)
          }
        }

        if (frames.length > 0) {
          const firstFrame = frames[0]
          if (firstFrame) {
            const firstFrameImg = firstFrame.querySelector('img')
            const firstFrameIris = firstFrame.querySelector('.project-reveal-iris')

            tl.to(firstFrame, {
              opacity: 1,
              scale: 1,
              duration: 0.3,
              ease: 'power2.out',
            })

            // 1. REVEAL ANIMATION (Rectangular Iris Reveal)
            const turnOnLabel = 'turnOn'
            tl.addLabel(turnOnLabel)

            if (firstFrameIris) {
              tl.to(firstFrameIris, {
                clipPath: 'inset(0%)',
                duration: 1,
                ease: 'expo.inOut',
              }, turnOnLabel)
            }

            if (firstFrameImg) {
              tl.to(firstFrameImg, {
                clipPath: 'inset(0%)',
                duration: 1,
                ease: 'expo.inOut',
              }, `${turnOnLabel}+=0.1`)
            }

            if (firstFrameIris) {
              tl.to(firstFrameIris, {
                opacity: 0,
                duration: 0.2,
              }, `${turnOnLabel}+=0.9`)
            }
          }
        }

        frames.forEach((frame, i) => {
          if (i === 0) return

          const label = `frame-${i}`
          tl.addLabel(label, '+=0.05')

          tl.to(frame, {
            yPercent: 0,
            xPercent: 0,
            opacity: 1,
            rotation: (i % 2 === 0 ? -4 : 4),
            ease: 'power2.out',
            duration: 1,
          }, label)

          const underlying = frames.slice(0, i)
          tl.to(underlying, {
            scale: 0.95,
            opacity: 0.7,
            duration: 0.5,
            ease: 'power1.out',
          }, `${label}+=0.5`)
        })

        // PAUSE: Keep the stack visible for a moment before moving to links
        tl.to({}, { duration: 1.5 })

        if (linksContainer && (props.project.websiteUrl || props.project.githubUrl)) {
          tl.addLabel('links')

          const isMobile = window.innerWidth < 1025
          const exitDuration = isMobile ? 0.1 : 0.4
          const entryDelay = isMobile ? 0.1 : 0.5
          const entryDuration = isMobile ? 0.8 : 1.2

          tl.to(frames, {
            yPercent: -250,
            opacity: 0,
            stagger: 0.01,
            duration: exitDuration,
            ease: 'power4.in',
          }, 'links')

          // Increase vertical travel and delay for mobile
          const linksY = isMobile ? -10 : -60

          tl.to(linksContainer, {
            opacity: 1,
            yPercent: linksY,
            pointerEvents: 'auto',
            duration: entryDuration,
            ease: 'power3.out',
          }, `links+=${entryDelay}`)

          tl.to({}, { duration: 0.8 })
        }
      }
    }, techContainerRef.value || document.body)
  }

  initAnimations()
})

onUnmounted(() => {
  if (ctx) ctx.revert()
})
</script>

<template>
  <div class="project-intro-wrapper">
    <!-- Project Header -->
    <div class="project-header relative z-[900] w-full bg-transparent pt-14 md:pt-20 lg:pt-32 pb-10">
      <div class="absolute left-0 top-2 md:top-12 flex items-center gap-4 z-30">
        <span class="text-[10px] font-mono text-white/30 tracking-widest uppercase">Project_</span>
        <span class="text-xl font-cyber text-cyber-yellow">{{ formatIndex(index) }}</span>
      </div>

      <div class="relative z-20 w-full">
        <h3 class="text-3xl md:text-5xl lg:text-7xl font-cyber mb-4 transition-colors duration-500 uppercase tracking-tighter">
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
    <div class="project-info-body relative z-10 w-full flex flex-col gap-8 pt-10 md:pt-20 pb-20 lg:pb-32">
      <div class="grid grid-cols-1 lg:flex lg:flex-row gap-4 lg:gap-8 items-start w-full justify-between">
        <div class="relative z-20 w-full lg:w-1/3 shrink-0 col-start-1 row-start-1">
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

        <div class="w-full z-[40] lg:w-[55%] relative col-start-1 row-start-1 lg:row-start-auto">
          <!-- Stack Container (Pinned Area) -->
          <div class="relative w-full aspect-video lg:aspect-auto mt-48 lg:mt-0">
            <div
              ref="imageContainerRef"
              class="relative w-full perspective-1000"
            >
              <!-- Gallery Frames -->
              <div
                v-for="(img, i) in allImages"
                :key="i"
                class="gallery-frame w-full flex justify-center will-change-transform"
                :class="[i === 0 ? 'relative' : 'absolute inset-0']"
                :style="{ zIndex: i + 10 }"
              >
                <!-- Frame Design (Polaroid) -->
                <div class="relative w-full p-3 bg-white/5 backdrop-blur-sm border-2 border-white/10 shadow-[0_0_50px_rgba(0,0,0,0.8)] group/frame transition-colors duration-300 clip-cyber-polaroid">
                  <!-- Tech Header -->
                  <div class="absolute top-0 left-0 w-full h-1 bg-cyber-yellow/50" />
                  <div class="w-full flex justify-between items-center mb-2 px-1">
                    <span class="text-[8px] font-mono text-white/40 tracking-widest uppercase">IMG_{{ formatIndex(i) }}</span>
                    <div class="flex gap-1">
                      <div class="w-1 h-1 bg-cyber-red animate-pulse" />
                      <div class="w-1 h-1 bg-cyber-blue" />
                    </div>
                  </div>

                  <!-- Photo Area -->
                  <div
                    class="cyber-image-hover relative w-full aspect-video overflow-hidden border border-white/10 group-hover/frame:border-cyber-blue/50 cursor-pointer group/image"
                    @click="toggleFullscreen(i)"
                  >
                    <!-- New Reveal Iris Layer (Yellow Warning Stripes) -->
                    <div
                      v-if="i === 0"
                      class="project-reveal-iris absolute inset-0 z-20 pointer-events-none"
                      style="background-image: repeating-linear-gradient(45deg, #FCEE0A, #FCEE0A 10px, #e5d300 10px, #e5d300 20px); background-size: 200% 200%;"
                    />

                    <img
                      :src="img"
                      class="w-full h-full object-cover grayscale opacity-80 group-hover/frame:grayscale-0 group-hover/frame:opacity-100"
                    >

                    <!-- MAXIMIZE OVERLAY -->
                    <div class="absolute inset-0 flex items-center justify-center pointer-events-none opacity-0 group-hover/image:opacity-100 transition-opacity duration-300 z-30">
                      <div class="bg-black/60 backdrop-blur-md border border-cyber-blue p-2 flex items-center gap-2 transform scale-90 group-hover/image:scale-100 transition-transform duration-300">
                        <div class="w-4 h-4 border-t-2 border-l-2 border-cyber-blue" />
                        <span class="font-mono text-[10px] text-cyber-blue tracking-[0.2em]">VIEW_FILE</span>
                        <div class="w-4 h-4 border-b-2 border-r-2 border-cyber-blue" />
                      </div>
                    </div>

                    <!-- Scanline Overlay -->
                    <div class="absolute inset-0 bg-scanlines opacity-10 pointer-events-none" />
                    <!-- Corner Markers -->
                    <div class="absolute top-2 left-2 w-2 h-2 border-t border-l border-white/50" />
                    <div class="absolute bottom-2 right-2 w-2 h-2 border-b border-r border-white/50" />
                  </div>

                  <!-- Polaroid Caption Area -->
                  <div class="mt-2 px-1">
                    <div class="flex justify-between items-end border-b border-white/10 pb-1 mb-1">
                      <span class="text-xs font-cyber text-white tracking-wide uppercase">{{ captions[i % captions.length] }}</span>
                      <span class="text-[8px] font-mono text-cyber-blue">DB_REF_{{ 9400 + i }}</span>
                    </div>
                    <p class="text-[8px] font-mono text-white/50 leading-tight">
                      SRC: {{ project.name }} // FRAME_{{ i }}<br>
                      STATUS: ARCHIVED
                    </p>
                  </div>

                  <!-- Decorative Elements -->
                  <div class="absolute -bottom-1 -right-1 w-4 h-4 bg-cyber-yellow clip-corner-br" />
                </div>
              </div>

              <!-- PROJECT LINKS (Hidden initially, appears at end of stack) -->
              <div class="links-container absolute inset-0 z-[100] flex flex-row items-center justify-center gap-4 md:gap-8 opacity-0 pointer-events-none translate-y-20 md:-translate-y-60">
                <!-- VISIT SITE BUTTON -->

                <a
                  v-if="project.websiteUrl"
                  :href="project.websiteUrl"
                  target="_blank"
                  class="group/btn relative w-40 md:w-56 h-14 md:h-16 bg-cyber-black/90 backdrop-blur-md border border-cyber-yellow/50 hover:border-cyber-yellow transition-all duration-300 hover:shadow-[0_0_30px_rgba(242,255,0,0.5)] pointer-events-auto hover:scale-105"
                >                  <!-- Animated Background Fill -->
                  <div class="absolute inset-0 bg-cyber-yellow translate-y-[100%] group-hover/btn:translate-y-0 transition-transform duration-300 ease-out" />

                  <!-- Content -->
                  <div class="relative w-full h-full flex items-center justify-center gap-3">
                    <span class="font-cyber text-base md:text-lg tracking-[0.1em] text-cyber-yellow group-hover/btn:text-black transition-colors duration-300">LAUNCH</span>
                    <div class="flex flex-col gap-1">
                      <div class="w-1 h-1 bg-cyber-yellow group-hover/btn:bg-black" />
                      <div class="w-1 h-1 bg-cyber-yellow group-hover/btn:bg-black" />
                    </div>
                  </div>

                  <!-- Tech Decorations -->
                  <div class="absolute top-0 left-0 w-3 h-3 border-t-2 border-l-2 border-cyber-yellow" />
                  <div class="absolute bottom-0 right-0 w-3 h-3 border-b-2 border-r-2 border-cyber-yellow" />
                  <div class="absolute top-1/2 right-0 w-1 h-4 bg-cyber-yellow/50 -translate-y-1/2" />
                </a>

                <!-- GITHUB BUTTON -->
                <a
                  v-if="project.githubUrl"
                  :href="project.githubUrl"
                  target="_blank"
                  class="group/btn relative w-40 md:w-56 h-14 md:h-16 bg-cyber-black/90 backdrop-blur-md border border-cyber-blue/50 hover:border-cyber-blue transition-all duration-300 hover:shadow-[0_0_30px_rgba(0,240,255,0.5)] pointer-events-auto hover:scale-105"
                >                  <!-- Animated Background Fill -->
                  <div class="absolute inset-0 bg-cyber-blue translate-y-[100%] group-hover/btn:translate-y-0 transition-transform duration-300 ease-out" />

                  <!-- Content -->
                  <div class="relative w-full h-full flex items-center justify-center gap-3">
                    <span class="font-cyber text-base md:text-lg tracking-[0.1em] text-cyber-blue group-hover/btn:text-black transition-colors duration-300">SOURCE</span>
                    <svg
                      class="w-5 h-5 fill-cyber-blue group-hover/btn:fill-black transition-colors duration-300"
                      viewBox="0 0 24 24"
                    >
                      <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
                    </svg>
                  </div>

                  <!-- Tech Decorations -->
                  <div class="absolute top-0 left-0 w-3 h-3 border-t-2 border-l-2 border-cyber-blue" />
                  <div class="absolute bottom-0 right-0 w-3 h-3 border-b-2 border-r-2 border-cyber-blue" />
                  <div class="absolute top-1/2 left-0 w-1 h-4 bg-cyber-blue/50 -translate-y-1/2" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- FULLSCREEN MODAL -->
      <Teleport to="body">
        <Transition name="cyber-modal">
          <div
            v-if="selectedIndex !== null"
            class="fixed inset-0 z-[10000] bg-cyber-black/98 flex flex-col items-center justify-center px-4 lg:px-6"
            @click.self="toggleFullscreen(null)"
          >
            <!-- Background Decoration -->
            <div class="absolute inset-0 bg-scanlines opacity-10 pointer-events-none" />

            <!-- Close Button (Sleek Neon Red Style) -->
            <button
              class="absolute top-6 right-6 lg:top-8 lg:right-8 flex items-center gap-3 group z-50"
              @click="toggleFullscreen(null)"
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
                :src="allImages[selectedIndex]"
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
