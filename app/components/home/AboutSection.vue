<script setup lang="ts">
import { ref, onMounted, watch, computed } from 'vue'
import { useUiStore } from '~/stores/ui'
import CyberReveal from '~/components/cyberpunk/CyberReveal.vue'
import CyberSection from '~/components/cyberpunk/CyberSection.vue'
import gsap from 'gsap'

const sectionRef = ref<HTMLElement | null>(null)
const uiStore = useUiStore()

const isHome = computed(() => uiStore.currentPhase === 'HOME')

onMounted(() => {
  const animateContainers = () => {
    if (!sectionRef.value) return
    const elements = sectionRef.value.querySelectorAll('.reveal-group')
    gsap.to(elements, {
      opacity: 1,
      x: 0,
      duration: 1.2,
      stagger: 0.2,
      ease: 'power4.out',
    })
  }

  if (isHome.value) {
    animateContainers()
  }
  else {
    watch(isHome, (val) => {
      if (val) animateContainers()
    }, { once: true })
  }
})
</script>

<template>
  <div
    ref="sectionRef"
    class="relative flex min-h-screen w-full items-center overflow-hidden bg-cyber-black text-white"
  >
    <!-- Content Wrapper -->
    <div class="flex w-full flex-col">
      <!-- Text Content -->
      <CyberSection custom-class="bg-transparent backdrop-blur-none">
        <div class="to-cyber-blue/5 pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent" />
        <div class="from-cyber-yellow/10 pointer-events-none absolute right-0 top-0 h-full w-1/3 bg-gradient-to-l to-transparent" />

        <!-- 2. Main Title -->
        <div class="reveal-group max-w-5xl -translate-x-12 opacity-0">
          <h3 class="mb-8 cursor-default text-5xl font-black uppercase leading-[0.9] tracking-tighter text-white md:text-7xl lg:text-9xl">
            <CyberReveal
              animation="typewriter"
              :duration="0.8"
              :delay="0"
              :auto-trigger="isHome"
              tag="span"
              class="block transition-colors duration-300 hover:text-cyber-blue"
            >
              Human soul,
            </CyberReveal>
            <CyberReveal
              animation="typewriter"
              :duration="1"
              :delay="0.1"
              :auto-trigger="isHome"
              tag="span"
              class="stroke-cyber block whitespace-nowrap text-transparent text-glow-blue"
            >
              Digital native.
            </CyberReveal>
          </h3>
        </div>

        <!-- 3. Bio -->
        <div class="reveal-group max-w-2xl -translate-x-12 opacity-0">
          <div class="space-y-8 font-mono text-lg leading-relaxed text-gray-400 md:text-xl lg:text-2xl">
            <p>
              <span class="mr-2 text-cyber-blue opacity-80">> EXEC:</span>
              <CyberReveal
                animation="typewriter"
                :duration="0.5"
                :delay="0.2"
                :auto-trigger="isHome"
                tag="span"
                class="text-white opacity-90"
              >
                LOAD_BIO_MODULE --VERBOSE
              </CyberReveal>
            </p>
            <p>
              <CyberReveal
                animation="typewriter"
                :duration="0.5"
                :delay="0.3"
                :auto-trigger="isHome"
                tag="span"
              >
                I am
              </CyberReveal>
              <span class="shadow-cyan font-bold text-cyber-blue">
                <CyberReveal
                  animation="typewriter"
                  :duration="0.5"
                  :delay="0.4"
                  :auto-trigger="isHome"
                  tag="span"
                >Veronica</CyberReveal>
              </span>
              <CyberReveal
                animation="typewriter"
                :duration="1.5"
                :delay="0.5"
                :auto-trigger="isHome"
                tag="span"
              >
                . A high-frequency developer specialized in bridging the gap between raw machine logic and visceral human experience.
              </CyberReveal>
            </p>
            <p class="text-base opacity-70 md:text-lg">
              <CyberReveal
                animation="typewriter"
                :duration="1.5"
                :delay="0.6"
                :auto-trigger="isHome"
                tag="span"
              >
                Passionate about pushing the boundaries of web technologies, creating immersive digital environments that resonate with the cyberpunk aesthetic and modern performance standards.
              </CyberReveal>
            </p>
          </div>
        </div>

        <!-- 4. Stats -->
        <div class="reveal-group mt-16 w-full max-w-2xl -translate-x-12 opacity-0">
          <div class="border-cyber-blue/20 grid grid-cols-2 gap-12 border-t pt-12">
            <div>
              <div class="text-cyber-blue/60 mb-3 text-[10px] font-black uppercase tracking-widest">
                <CyberReveal
                  animation="typewriter"
                  :duration="0.4"
                  :delay="0.7"
                  :auto-trigger="isHome"
                >
                  SYSTEM_STATUS
                </CyberReveal>
              </div>
              <div class="flex items-center gap-3 text-2xl font-bold uppercase tracking-tighter text-white md:text-3xl">
                <span class="size-3 animate-pulse rounded-full bg-green-500 shadow-[0_0_10px_#22C55E]" />
                <CyberReveal
                  animation="typewriter"
                  :duration="0.4"
                  :delay="0.8"
                  :auto-trigger="isHome"
                >
                  ONLINE
                </CyberReveal>
              </div>
            </div>
            <div>
              <div class="text-cyber-red/60 mb-3 text-[10px] font-black uppercase tracking-widest">
                <CyberReveal
                  animation="typewriter"
                  :duration="0.4"
                  :delay="0.9"
                  :auto-trigger="isHome"
                >
                  LOCAL_NODE
                </CyberReveal>
              </div>
              <div class="text-2xl font-bold uppercase tracking-tighter text-white md:text-3xl">
                <CyberReveal
                  animation="typewriter"
                  :duration="0.4"
                  :delay="1.0"
                  :auto-trigger="isHome"
                >
                  EU_REGION // ITA
                </CyberReveal>
              </div>
            </div>
          </div>
        </div>
      </CyberSection>
    </div>

    <!-- Decorative background elements -->
    <div class="pointer-events-none absolute left-0 top-0 size-full opacity-20">
      <div class="absolute left-10 top-10 select-none text-[15vw] font-black uppercase tracking-tighter text-white/5">
        VERONICA
      </div>
      <div class="absolute bottom-10 right-10 select-none text-right text-[15vw] font-black uppercase tracking-tighter text-white/5">
        DEVELOPER
      </div>
    </div>
  </div>
</template>

<style scoped>
.stroke-cyber {
  -webkit-text-stroke: 1.5px var(--cyber-blue);
}

.bg-grid {
  background-image:
    linear-gradient(to right, rgb(0 240 255 / 5%) 1px, transparent 1px),
    linear-gradient(to bottom, rgb(0 240 255 / 5%) 1px, transparent 1px);
  background-size: 40px 40px;
}

.text-glow-blue {
  text-shadow: 0 0 20px rgb(0 240 255 / 30%);
}

.shadow-cyan {
  text-shadow: 0 0 10px var(--cyber-blue);
}
</style>
