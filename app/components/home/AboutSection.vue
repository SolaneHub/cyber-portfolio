<script setup lang="ts">
import { ref, onMounted, watch } from 'vue'
import { useUiStore } from '~/stores/ui'
import CyberReveal from '~/components/cyberpunk/CyberReveal.vue'
import CyberSection from '~/components/cyberpunk/CyberSection.vue'
import { useCyberText } from '~/composables/useCyberText'
import gsap from 'gsap'

const container = ref<HTMLElement | null>(null)
const uiStore = useUiStore()
const { typewriterReveal } = useCyberText()

const triggerAllReveals = () => {
  if (!container.value) return
  const reveals = container.value.querySelectorAll('.cyber-reveal-ins')
  reveals.forEach((el, i) => {
    // We manually trigger them to ensure they play after preloader
    typewriterReveal(el as HTMLElement, undefined, {
      autoTrigger: false,
      delay: i * 0.1,
      duration: 0.8,
    })
  })
}

onMounted(() => {
  if (!container.value) return

  const elements = container.value.querySelectorAll('.reveal-group')

  // Sync animations with preloader
  if (uiStore.currentPhase === 'HOME') {
    gsap.to(elements, {
      opacity: 1,
      x: 0,
      duration: 1.2,
      stagger: 0.2,
      ease: 'power4.out',
    })
    triggerAllReveals()
  }
  else {
    const unwatch = watch(() => uiStore.currentPhase, (phase) => {
      if (phase === 'HOME') {
        gsap.to(elements, {
          opacity: 1,
          x: 0,
          duration: 1.2,
          stagger: 0.2,
          ease: 'power4.out',
        })
        triggerAllReveals()
        unwatch()
      }
    })
  }
})
</script>

<template>
  <div
    ref="container"
    class="relative w-full min-h-screen bg-cyber-black text-white overflow-hidden flex items-center"
    :style="{ backgroundColor: 'var(--cyber-black)' }"
  >
    <!-- Content Wrapper -->
    <div class="w-full flex flex-col">
      <!-- Text Content -->
      <CyberSection custom-class="bg-transparent backdrop-blur-none">
        <div class="absolute inset-0 bg-gradient-to-b from-transparent to-cyber-blue/5 pointer-events-none" />
        <div class="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-cyber-yellow/10 to-transparent pointer-events-none" />

        <!-- 2. Main Title -->
        <div class="reveal-group opacity-0 -translate-x-12 max-w-5xl">
          <h3 class="text-5xl md:text-7xl lg:text-9xl font-black leading-[0.9] uppercase tracking-tighter mb-8 text-white cursor-default">
            <CyberReveal
              animation="typewriter"
              :duration="0.8"
              tag="span"
              class="block hover:text-cyber-blue transition-colors duration-300"
            >
              Human soul,
            </CyberReveal>
            <CyberReveal
              animation="typewriter"
              :duration="1"
              tag="span"
              class="text-transparent stroke-cyber text-glow-blue block whitespace-nowrap"
              :style="{ color: 'transparent' }"
            >
              Digital native.
            </CyberReveal>
          </h3>
        </div>

        <!-- 3. Bio -->
        <div class="reveal-group opacity-0 -translate-x-12 max-w-2xl">
          <div class="font-mono text-gray-400 text-lg md:text-xl lg:text-2xl leading-relaxed space-y-8">
            <p>
              <span class="text-cyber-blue opacity-80 mr-2">> EXEC:</span>
              <CyberReveal
                animation="typewriter"
                :duration="0.5"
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
                tag="span"
              >
                I am
              </CyberReveal>
              <span
                class="text-cyber-blue font-bold shadow-cyan"
                :style="{ color: 'var(--cyber-blue)' }"
              >
                <CyberReveal
                  animation="typewriter"
                  :duration="0.5"
                  tag="span"
                >Redacted</CyberReveal>
              </span>
              <CyberReveal
                animation="typewriter"
                :duration="1.5"
                tag="span"
              >
                . A high-frequency developer specialized in bridging the gap between raw machine logic and visceral human experience.
              </CyberReveal>
            </p>
            <p class="text-base md:text-lg opacity-70">
              <CyberReveal
                animation="typewriter"
                :duration="1.5"
                tag="span"
              >
                Passionate about pushing the boundaries of web technologies, creating immersive digital environments that resonate with the cyberpunk aesthetic and modern performance standards.
              </CyberReveal>
            </p>
          </div>
        </div>

        <!-- 4. Stats -->
        <div class="reveal-group opacity-0 -translate-x-12 w-full max-w-2xl mt-16">
          <div class="grid grid-cols-2 gap-12 border-t border-cyber-blue/20 pt-12">
            <div>
              <div class="text-[10px] text-cyber-blue/60 mb-3 uppercase tracking-widest font-black">
                <CyberReveal
                  animation="typewriter"
                  :duration="0.4"
                >
                  SYSTEM_STATUS
                </CyberReveal>
              </div>
              <div class="text-2xl md:text-3xl text-white font-bold tracking-tighter uppercase flex items-center gap-3">
                <span class="w-3 h-3 rounded-full bg-green-500 animate-pulse shadow-[0_0_10px_#22C55E]" />
                <CyberReveal
                  animation="typewriter"
                  :duration="0.4"
                >
                  ONLINE
                </CyberReveal>
              </div>
            </div>
            <div>
              <div class="text-[10px] text-cyber-red/60 mb-3 uppercase tracking-widest font-black">
                <CyberReveal
                  animation="typewriter"
                  :duration="0.4"
                >
                  LOCAL_NODE
                </CyberReveal>
              </div>
              <div class="text-2xl md:text-3xl text-white font-bold tracking-tighter uppercase">
                <CyberReveal
                  animation="typewriter"
                  :duration="0.4"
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
    <div class="absolute top-0 left-0 w-full h-full pointer-events-none opacity-20">
      <div class="absolute top-1/4 -right-20 text-[20vw] font-black text-white/5 select-none uppercase tracking-tighter rotate-90">
        VERONICA
      </div>
      <div class="absolute bottom-1/4 -left-20 text-[20vw] font-black text-white/5 select-none uppercase tracking-tighter -rotate-90">
        DEVELOPER
      </div>
    </div>
  </div>
</template>

<style scoped>
.stroke-cyber {
  -webkit-text-stroke: 1.5px #00F0FF;
}

.bg-grid {
  background-size: 40px 40px;
  background-image:
    linear-gradient(to right, rgba(0, 240, 255, 0.05) 1px, transparent 1px),
    linear-gradient(to bottom, rgba(0, 240, 255, 0.05) 1px, transparent 1px);
}

.text-glow-blue {
  text-shadow: 0 0 20px rgba(0, 240, 255, 0.3);
}
</style>
