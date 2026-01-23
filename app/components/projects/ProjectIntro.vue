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

        if (linksContainer && (props.project.websiteUrl || props.project.githubUrl)) {
          tl.addLabel('links')

          tl.to(frames, {
            yPercent: -250,
            opacity: 0,
            stagger: 0.01,
            duration: 0.1,
            ease: 'power4.in',
          }, 'links')

          tl.to(linksContainer, {
            opacity: 1,
            yPercent: 0,
            pointerEvents: 'auto',
            duration: 0.4,
            ease: 'power2.out',
          }, 'links+=0.1')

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
    <div class="project-header relative z-[900] w-full bg-transparent pb-10 pt-20 lg:pt-32">
      <div class="absolute left-0 top-12 z-30 flex items-center gap-4">
        <span class="font-mono text-[10px] uppercase tracking-widest text-white/30">Project_</span>
        <span class="font-cyber text-xl text-cyber-yellow">{{ formatIndex(index) }}</span>
      </div>

      <div class="relative z-20 w-full">
        <h3 class="mb-4 font-cyber text-4xl uppercase tracking-tighter transition-colors duration-500 lg:text-7xl">
          {{ project.name }}
        </h3>
        <div class="flex items-center gap-6 font-mono text-sm tracking-widest text-white/50 lg:text-base">
          <span>{{ project.year }}</span>
          <span class="h-px w-12 bg-white/20" />
          <span class="uppercase">{{ project.role }}</span>
        </div>
      </div>
    </div>

    <!-- Part 1: Info Body -->
    <div class="project-info-body relative z-10 flex w-full flex-col gap-8 py-20 lg:pb-32">
      <div class="flex w-full flex-col items-start justify-between gap-4 lg:flex-row lg:gap-8">
        <div class="relative z-20 w-full shrink-0 lg:w-1/3">
          <p class="project-description-text mb-8 font-mono text-base leading-relaxed text-white/40 lg:text-xl">
            {{ project.description }}
          </p>

          <!-- Tech Capsules -->
          <div
            ref="techContainerRef"
            class="flex flex-wrap gap-2 border-t border-white/5 pt-4"
          >
            <div
              v-for="tech in project.technologies"
              :key="tech"
              class="tech-capsule group/tech relative cursor-crosshair overflow-hidden border border-white/10 bg-white/5 px-3 py-1 opacity-0 transition-colors duration-300"
            >
              <!-- Hover background animation -->
              <div class="bg-cyber-blue/10 absolute inset-0 translate-y-full transition-transform duration-300 group-hover/tech:translate-y-0" />

              <div class="relative flex items-center gap-2">
                <div class="tech-dot tech-dot-pulse size-1 bg-cyber-blue" />
                <span class="font-mono text-[10px] uppercase tracking-wider text-white/60 group-hover:text-white">
                  {{ tech }}
                </span>
              </div>
            </div>
          </div>
        </div>

        <div class="relative z-40 w-full lg:w-[55%]">
          <!-- Stack Container (Pinned Area) -->
          <div
            ref="imageContainerRef"
            class="perspective-1000 relative w-full"
          >
            <!-- Gallery Frames -->
            <div
              v-for="(img, i) in allImages"
              :key="i"
              class="gallery-frame flex w-full justify-center will-change-transform"
              :class="[i === 0 ? 'relative' : 'absolute inset-0']"
              :style="{ zIndex: i + 10 }"
            >
              <!-- Frame Design (Polaroid) -->
              <div class="group/frame clip-cyber-polaroid relative w-full border-2 border-white/10 bg-white/5 p-3 shadow-[0_0_50px_rgba(0,0,0,0.8)] backdrop-blur-sm transition-colors duration-300">
                <!-- Tech Header -->
                <div class="bg-cyber-yellow/50 absolute left-0 top-0 h-1 w-full" />
                <div class="mb-2 flex w-full items-center justify-between px-1">
                  <span class="font-mono text-[8px] uppercase tracking-widest text-white/40">IMG_{{ formatIndex(i) }}</span>
                  <div class="flex gap-1">
                    <div class="size-1 animate-pulse bg-cyber-red" />
                    <div class="size-1 bg-cyber-blue" />
                  </div>
                </div>

                <!-- Photo Area -->
                <div
                  class="cyber-image-hover group-hover/frame:border-cyber-blue/50 group/image relative aspect-video w-full cursor-pointer overflow-hidden border border-white/10"
                  @click="toggleFullscreen(i)"
                >
                  <!-- New Reveal Iris Layer (Yellow Warning Stripes) -->
                  <div
                    v-if="i === 0"
                    class="project-reveal-iris pointer-events-none absolute inset-0 z-20"
                    style="background-image: repeating-linear-gradient(45deg, #FCEE0A, #FCEE0A 10px, #e5d300 10px, #e5d300 20px); background-size: 200% 200%;"
                  />

                  <img
                    :src="img"
                    class="size-full object-cover opacity-80 grayscale group-hover/frame:opacity-100 group-hover/frame:grayscale-0"
                  >

                  <!-- MAXIMIZE OVERLAY -->
                  <div class="pointer-events-none absolute inset-0 z-30 flex items-center justify-center opacity-0 transition-opacity duration-300 group-hover/image:opacity-100">
                    <div class="flex scale-90 items-center gap-2 border border-cyber-blue bg-black/60 p-2 backdrop-blur-md transition-transform duration-300 group-hover/image:scale-100">
                      <div class="size-4 border-l-2 border-t-2 border-cyber-blue" />
                      <span class="font-mono text-[10px] tracking-[0.2em] text-cyber-blue">VIEW_FILE</span>
                      <div class="size-4 border-b-2 border-r-2 border-cyber-blue" />
                    </div>
                  </div>

                  <!-- Scanline Overlay -->
                  <div class="bg-scanlines pointer-events-none absolute inset-0 opacity-10" />
                  <!-- Corner Markers -->
                  <div class="absolute left-2 top-2 size-2 border-l border-t border-white/50" />
                  <div class="absolute bottom-2 right-2 size-2 border-b border-r border-white/50" />
                </div>

                <!-- Polaroid Caption Area -->
                <div class="mt-2 px-1">
                  <div class="mb-1 flex items-end justify-between border-b border-white/10 pb-1">
                    <span class="font-cyber text-xs uppercase tracking-wide text-white">{{ captions[i % captions.length] }}</span>
                    <span class="font-mono text-[8px] text-cyber-blue">DB_REF_{{ 9400 + i }}</span>
                  </div>
                  <p class="font-mono text-[8px] leading-tight text-white/50">
                    SRC: {{ project.name }} // FRAME_{{ i }}<br>
                    STATUS: ARCHIVED
                  </p>
                </div>

                <!-- Decorative Elements -->
                <div class="clip-corner-br absolute -bottom-1 -right-1 size-4 bg-cyber-yellow" />
              </div>
            </div>

            <!-- PROJECT LINKS (Hidden initially, appears at end of stack) -->
            <div class="links-container pointer-events-none absolute inset-0 z-[100] flex -translate-y-60 flex-row items-center justify-center gap-8 opacity-0">
              <!-- VISIT SITE BUTTON -->

              <a
                v-if="project.websiteUrl"
                :href="project.websiteUrl"
                target="_blank"
                class="group/btn bg-cyber-black/90 border-cyber-yellow/50 pointer-events-auto relative h-16 w-56 border backdrop-blur-md transition-all duration-300 hover:scale-105 hover:border-cyber-yellow hover:shadow-[0_0_30px_rgba(242,255,0,0.5)]"
              >
                <!-- Animated Background Fill -->
                <div class="absolute inset-0 translate-y-full bg-cyber-yellow transition-transform duration-300 ease-out group-hover/btn:translate-y-0" />

                <!-- Content -->
                <div class="relative flex size-full items-center justify-center gap-3">
                  <span class="font-cyber text-lg tracking-widest text-cyber-yellow transition-colors duration-300 group-hover/btn:text-black">LAUNCH</span>
                  <div class="flex flex-col gap-1">
                    <div class="size-1 bg-cyber-yellow group-hover/btn:bg-black" />
                    <div class="size-1 bg-cyber-yellow group-hover/btn:bg-black" />
                  </div>
                </div>

                <!-- Tech Decorations -->
                <div class="absolute left-0 top-0 size-3 border-l-2 border-t-2 border-cyber-yellow" />
                <div class="absolute bottom-0 right-0 size-3 border-b-2 border-r-2 border-cyber-yellow" />
                <div class="bg-cyber-yellow/50 absolute right-0 top-1/2 h-4 w-1 -translate-y-1/2" />
              </a>

              <!-- GITHUB BUTTON -->
              <a
                v-if="project.githubUrl"
                :href="project.githubUrl"
                target="_blank"
                class="group/btn bg-cyber-black/90 border-cyber-blue/50 pointer-events-auto relative h-16 w-56 border backdrop-blur-md transition-all duration-300 hover:scale-105 hover:border-cyber-blue hover:shadow-[0_0_30px_rgba(0,240,255,0.5)]"
              >
                <!-- Animated Background Fill -->
                <div class="absolute inset-0 translate-y-full bg-cyber-blue transition-transform duration-300 ease-out group-hover/btn:translate-y-0" />

                <!-- Content -->
                <div class="relative flex size-full items-center justify-center gap-3">
                  <span class="font-cyber text-lg tracking-widest text-cyber-blue transition-colors duration-300 group-hover/btn:text-black">SOURCE</span>
                  <svg
                    class="size-5 fill-cyber-blue transition-colors duration-300 group-hover/btn:fill-black"
                    viewBox="0 0 24 24"
                  >
                    <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
                  </svg>
                </div>

                <!-- Tech Decorations -->
                <div class="absolute left-0 top-0 size-3 border-l-2 border-t-2 border-cyber-blue" />
                <div class="absolute bottom-0 right-0 size-3 border-b-2 border-r-2 border-cyber-blue" />
                <div class="bg-cyber-blue/50 absolute left-0 top-1/2 h-4 w-1 -translate-y-1/2" />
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
          class="bg-cyber-black/98 fixed inset-0 z-[10000] flex flex-col items-center justify-center px-4 lg:px-6"
          @click.self="toggleFullscreen(null)"
        >
          <!-- Background Decoration -->
          <div class="bg-scanlines pointer-events-none absolute inset-0 opacity-10" />

          <!-- Close Button (Sleek Neon Red Style) -->
          <button
            class="group absolute right-6 top-6 z-50 flex items-center gap-3 lg:right-8 lg:top-8"
            @click="toggleFullscreen(null)"
          >
            <div class="flex flex-col items-end">
              <span class="font-mono text-[10px] tracking-[0.3em] text-cyber-red opacity-50 transition-opacity group-hover:opacity-100">DISCONNECT</span>
              <span class="font-mono text-[8px] text-white/20">ESC_TO_EXIT</span>
            </div>
            <div class="border-cyber-red/30 relative flex size-12 items-center justify-center border bg-black transition-all duration-300 group-hover:border-cyber-red group-hover:shadow-[0_0_15px_rgba(255,0,60,0.4)]">
              <!-- Animated background bars -->
              <div class="absolute inset-0 flex flex-col justify-between p-1 opacity-20 group-hover:opacity-40">
                <div class="h-px w-full bg-cyber-red" />
                <div class="h-px w-full bg-cyber-red" />
              </div>
              <!-- The X -->
              <div class="relative size-6">
                <div class="absolute left-0 top-1/2 h-0.5 w-full rotate-45 bg-cyber-red transition-transform group-hover:scale-110" />
                <div class="absolute left-0 top-1/2 h-0.5 w-full -rotate-45 bg-cyber-red transition-transform group-hover:scale-110" />
              </div>
            </div>
          </button>

          <!-- Main Image Container (Wider) -->
          <div class="group/viewer relative flex size-full max-w-[95vw] items-center justify-center border-y border-white/5 bg-black/40">
            <!-- Dynamic Scanline frame -->
            <div class="pointer-events-none absolute inset-0 border-x border-white/5" />

            <!-- Animated Corner Brackets -->
            <div class="absolute left-0 top-0 size-16 border-l border-t border-cyber-blue opacity-30 transition-all group-hover/viewer:opacity-100" />
            <div class="absolute bottom-0 right-0 size-16 border-b border-r border-cyber-blue opacity-30 transition-all group-hover/viewer:opacity-100" />

            <img
              :src="allImages[selectedIndex]"
              class="relative z-0 size-full object-contain"
            >

            <!-- Technical HUD overlay -->
            <div class="absolute bottom-4 left-6 flex items-center gap-6">
              <div class="flex flex-col">
                <span class="font-mono text-[10px] uppercase tracking-widest text-cyber-blue">Buffer_Stream</span>
                <span class="font-mono text-[8px] text-white/30">STATUS: STABLE_CONNECTION</span>
              </div>
              <div class="h-8 w-px bg-white/10" />
              <div class="flex flex-col">
                <span class="font-mono text-[10px] uppercase tracking-widest text-cyber-yellow">{{ project.name }}</span>
                <span class="font-mono text-[8px] text-white/30">ID: {{ (index + 1).toString().padStart(4, '0') }} // NIGHT_CITY_INTERNAL</span>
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
  filter: blur(10px);
  opacity: 0;
  transform: scale(0.95);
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
