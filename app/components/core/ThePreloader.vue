<script setup lang="ts">
import { ref, onMounted, computed, onUnmounted } from 'vue'
import gsap from 'gsap'
import { useUiStore } from '~/stores/ui'
import { useCyberText } from '~/composables/useCyberText'

const uiStore = useUiStore()
const { applyShake } = useCyberText()

// --- Configuration ---
const COLORS = {
  PRIMARY: '#FCEE0A', // Cyber Yellow
  ERROR: '#FF003C',   // Cyber Red
  BLUE: '#00F0FF',    // Cyber Blue
  BG_ERROR: '#300000',
}

// --- State ---
const isComplete = computed(() => uiStore.isHome())
const progress = ref(0)
const statusText = ref('INITIALIZING SYSTEM...')
const subStatus = ref('v2.77.4')
const isError = ref(false)
const isGlitching = ref(false)
const mainContainer = ref<HTMLElement | null>(null)

// --- Derived State ---
const radius = 80
const circumference = 2 * Math.PI * radius
const dashOffset = computed(() => {
  return circumference - (progress.value / 100) * circumference
})

const circleColor = computed(() => isError.value ? COLORS.ERROR : COLORS.PRIMARY)
const dropShadowColor = computed(() => isError.value ? 'rgba(255, 0, 60, 0.5)' : 'rgba(252, 238, 10, 0.5)')

// --- Animations ---

const triggerError = () => {
  isError.value = true
  statusText.value = 'CRITICAL ERROR: MEM_OVERFLOW'
  subStatus.value = 'FATAL'

  if (mainContainer.value) {
    applyShake(mainContainer.value, 15)
  }

  gsap.to(document.body, {
    backgroundColor: COLORS.BG_ERROR,
    duration: 0.1,
    yoyo: true,
    repeat: 3,
    onComplete: () => {
      gsap.set(document.body, { backgroundColor: '' })
    },
  })
}

const resolveError = () => {
  isError.value = false
  // Flash effect
  if (mainContainer.value) {
    gsap.fromTo(mainContainer.value,
      { filter: 'brightness(2)' },
      { filter: 'brightness(1)', duration: 0.5 },
    )
  }
}

const runLoaderSequence = async () => {
  // Phase 1: Initial fast load
  statusText.value = 'LOADING KERNEL...'
  await gsap.to(progress, { value: 32, duration: 0.8, ease: 'power2.out' })

  // Phase 2: Slow down
  statusText.value = 'ALLOCATING MEMORY...'
  subStatus.value = '0x004F22'
  await gsap.to(progress, { value: 45, duration: 1.2, ease: 'linear' })

  // Phase 3: FAILURE
  triggerError()
  await new Promise(resolve => setTimeout(resolve, 1500))

  // Phase 4: Recovery
  resolveError()
  statusText.value = 'BYPASSING FIREWALL...'
  subStatus.value = 'OVERRIDE'

  // Jump progress
  progress.value = 55
  await new Promise(resolve => setTimeout(resolve, 300))

  // Phase 5: Glitchy Progress
  statusText.value = 'INJECTING ASSETS...'
  isGlitching.value = true

  const glitchTimer = setInterval(() => {
    subStatus.value = `RECOVERING_0x${Math.floor(Math.random() * 0xFF).toString(16).toUpperCase()}`
  }, 80)

  // Glitchy effect using stepped ease
  await gsap.to(progress, {
    value: 88,
    duration: 1.5,
    ease: 'steps(10)',
  })

  clearInterval(glitchTimer)

  // Phase 6: Finalize
  isGlitching.value = false
  statusText.value = 'SYNCHRONIZING...'
  subStatus.value = 'ALMOST READY'
  await gsap.to(progress, { value: 100, duration: 0.8, ease: 'power2.out' })

  // Complete
  await new Promise(resolve => setTimeout(resolve, 200))
  statusText.value = 'ACCESS GRANTED'

  await new Promise(resolve => setTimeout(resolve, 500))
  uiStore.advanceToHome()
}

onMounted(() => {
  if (uiStore.isHome()) return
  document.body.style.overflow = 'hidden'
  runLoaderSequence()
})

onUnmounted(() => {
  document.body.style.overflow = ''
})
</script>

<template>
  <div
    v-if="!isComplete"
    class="fixed inset-0 z-[100] overflow-hidden font-mono select-none"
  >
    <!-- Static Background -->
    <div class="absolute inset-0 bg-cyber-black z-0" />

    <!-- Shaking Container -->
    <div
      ref="mainContainer"
      class="relative z-10 w-full h-full flex flex-col items-center justify-center"
    >
      <!-- Background Grid -->
      <div class="absolute inset-0 z-0 pointer-events-none opacity-20 bg-grid-pattern" />

      <!-- Main Loader Container -->
      <div class="relative z-10 scale-75 md:scale-100">
        <!-- Outer Rotating Rings -->
        <div
          class="absolute inset-0 rounded-full border w-[300px] h-[300px] -m-[50px] animate-spin-slow"
          :class="isError ? 'border-cyber-red/50' : 'border-cyber-gray/30'"
        />
        <div
          class="absolute inset-0 rounded-full border-t border-b w-[340px] h-[340px] -m-[70px] animate-spin-reverse-slow"
          :class="isError ? 'border-cyber-red/80' : 'border-cyber-blue/60'"
        />

        <!-- SVG Circle Progress -->
        <div class="relative w-[200px] h-[200px] flex items-center justify-center">
          <svg class="w-full h-full transform -rotate-90">
            <!-- Track -->
            <circle
              cx="100"
              cy="100"
              :r="radius"
              fill="transparent"
              stroke="#1a1a1a"
              stroke-width="12"
            />
            <!-- Progress -->
            <circle
              class="transition-all duration-100 ease-linear"
              cx="100"
              cy="100"
              :r="radius"
              fill="transparent"
              :stroke="circleColor"
              stroke-width="12"
              :stroke-dasharray="circumference"
              :stroke-dashoffset="dashOffset"
              stroke-linecap="round"
              :style="{ filter: `drop-shadow(0 0 8px ${dropShadowColor})` }"
            />
          </svg>

          <!-- Percentage Text -->
          <div class="absolute inset-0 flex flex-col items-center justify-center">
            <span
              class="text-4xl md:text-5xl font-bold font-cyber tracking-widest"
              :class="isError ? 'text-cyber-red animate-pulse-fast' : 'text-cyber-yellow'"
            >
              {{ Math.floor(progress) }}<span class="text-xl">%</span>
            </span>
          </div>
        </div>
      </div>

      <!-- Status Text -->
      <div class="relative z-10 mt-12 text-center h-24 w-full px-4">
        <h2
          class="text-xl md:text-2xl font-bold tracking-[0.2em] mb-2"
          :class="isError ? 'text-cyber-red glitch-text' : 'text-cyber-blue'"
          :data-text="statusText"
        >
          {{ statusText }}
        </h2>
        <p
          class="text-xs uppercase tracking-widest"
          :class="isError ? 'text-cyber-red/80' : 'text-cyber-blue/80'"
        >
          PROCESS_ID: <span :class="isError ? 'text-cyber-red' : 'text-white'">{{ subStatus }}</span>
        </p>

        <!-- Decorative bits (Dynamic Feedback) -->
        <div
          class="mt-4 flex gap-2 justify-center transition-opacity duration-300"
          :class="isError || isGlitching ? 'opacity-100' : 'opacity-50'"
        >
          <span
            v-for="i in 3"
            :key="i"
            class="w-2 h-2 bg-current"
            :class="[
              isError ? 'animate-ping text-cyber-red'
              : isGlitching ? 'animate-pulse-fast text-cyber-blue'
                : 'animate-pulse',
            ]"
            :style="!isError && !isGlitching ? { animationDelay: `${(i - 1) * 0.2}s` } : { animationDelay: `${(i - 1) * 0.05}s` }"
          />
        </div>
      </div>

      <!-- Glitch Overlay -->
      <div
        v-if="isGlitching || isError"
        class="absolute inset-0 z-20 pointer-events-none opacity-10 mix-blend-overlay glitch-overlay"
        :class="isError ? 'bg-cyber-red' : 'bg-cyber-blue'"
      />
    </div>
  </div>
</template>

<style scoped>
.bg-grid-pattern {
  background-image:
    linear-gradient(to right, rgba(255, 255, 255, 0.05) 1px, transparent 1px),
    linear-gradient(to bottom, rgba(255, 255, 255, 0.05) 1px, transparent 1px);
  background-size: 40px 40px;
}

.animate-spin-slow {
  animation: spin 8s linear infinite;
}

.animate-spin-reverse-slow {
  animation: spin 12s linear infinite reverse;
}

@keyframes spin {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}

.glitch-text {
  position: relative;
}

.glitch-text::before,
.glitch-text::after {
  content: attr(data-text);
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  opacity: 0.8;
}

.glitch-text::before {
  color: #0ff;
  clip-path: polygon(0 0, 100% 0, 100% 45%, 0 45%);
  transform: translate(-2px, -2px);
  animation: glitch-anim-1 0.3s infinite linear alternate-reverse;
}

.glitch-text::after {
  color: #f0f;
  clip-path: polygon(0 55%, 100% 55%, 100% 100%, 0 100%);
  transform: translate(2px, 2px);
  animation: glitch-anim-2 0.3s infinite linear alternate-reverse;
}

@keyframes glitch-anim-1 {
  0% { clip-path: inset(20% 0 80% 0); }
  20% { clip-path: inset(60% 0 10% 0); }
  40% { clip-path: inset(40% 0 50% 0); }
  60% { clip-path: inset(80% 0 5% 0); }
  80% { clip-path: inset(10% 0 70% 0); }
  100% { clip-path: inset(30% 0 20% 0); }
}

@keyframes glitch-anim-2 {
  0% { clip-path: inset(10% 0 60% 0); }
  20% { clip-path: inset(30% 0 20% 0); }
  40% { clip-path: inset(70% 0 10% 0); }
  60% { clip-path: inset(20% 0 50% 0); }
  80% { clip-path: inset(50% 0 30% 0); }
  100% { clip-path: inset(0% 0 90% 0); }
}

.glitch-overlay {
  animation: flash-glitch 0.2s infinite;
}

@keyframes flash-glitch {
  0% { opacity: 0.1; }
  50% { opacity: 0.3; transform: translateX(5px); }
  100% { opacity: 0.1; transform: translateX(-5px); }
}

.animate-pulse-fast {
    animation: pulse 0.1s cubic-bezier(0.4, 0, 0.6, 1) infinite;
}
</style>
