<script setup lang="ts">
import { ref, onMounted, computed, onUnmounted } from 'vue'
import { useUiStore } from '~/stores/ui'
import { useCyberText } from '~/composables/useCyberText'
import gsap from 'gsap'

const uiStore = useUiStore()
const { applyShake } = useCyberText()

// State derived from Store
const isComplete = computed(() => uiStore.isHome())

// Local State
const progress = ref(0)
const statusText = ref('INITIALIZING SYSTEM...')
const isError = ref(false)
const isGlitching = ref(false)
const subStatus = ref('v2.77.4')

// Animation references
const mainContainer = ref<HTMLElement | null>(null)

// Circle properties
const radius = 80
const circumference = 2 * Math.PI * radius
const dashOffset = computed(() => {
  return circumference - (progress.value / 100) * circumference
})

// Failure Simulation Sequence
const runLoaderSequence = async () => {
  // Phase 1: Initial fast load
  statusText.value = 'LOADING KERNEL...'
  await animateProgress(0, 32, 800)

  // Phase 2: Slow down & accumulation
  statusText.value = 'ALLOCATING MEMORY...'
  subStatus.value = '0x004F22'
  await animateProgress(32, 45, 1200)

  // Phase 3: FAILURE
  triggerError()
  await delay(1500) // Hold on error

  // Phase 4: Recovery
  resolveError()
  statusText.value = 'BYPASSING FIREWALL...'
  subStatus.value = 'OVERRIDE'
  // Jump progress
  progress.value = 55
  await delay(300)

  // Phase 5: Fast erratic loading (Glitchy)
  statusText.value = 'INJECTING ASSETS...'
  isGlitching.value = true
  await erraticProgress(55, 88)

  // Phase 6: Finalize
  isGlitching.value = false
  statusText.value = 'SYNCHRONIZING...'
  subStatus.value = 'ALMOST READY'
  await animateProgress(88, 100, 800)

  // Complete
  await delay(200)
  statusText.value = 'SYSTEM READY'
  statusText.value = 'ACCESS GRANTED'

  await delay(500)
  uiStore.advanceToHome()
}

// Helper: Smooth progress animation
const animateProgress = (start: number, end: number, duration: number) => {
  return new Promise<void>((resolve) => {
    const startTime = performance.now()
    const update = (currentTime: number) => {
      const elapsed = currentTime - startTime
      const progressRatio = Math.min(elapsed / duration, 1)

      // Ease out cubic
      const ease = 1 - Math.pow(1 - progressRatio, 3)

      progress.value = start + (end - start) * ease

      if (progressRatio < 1) {
        requestAnimationFrame(update)
      }
      else {
        progress.value = end
        resolve()
      }
    }
    requestAnimationFrame(update)
  })
}

// Helper: Erratic progress (random jumps)
const erraticProgress = (start: number, end: number) => {
  return new Promise<void>((resolve) => {
    let current = start
    const interval = setInterval(() => {
      // Random increment
      const jump = Math.random() * 5
      current += jump

      // Occasional small drop back
      if (Math.random() > 0.8) current -= 2

      if (current >= end) {
        current = end
        progress.value = current
        clearInterval(interval)
        resolve()
      }
      else {
        progress.value = current
      }
    }, 50)
  })
}

const triggerError = () => {
  isError.value = true
  statusText.value = 'CRITICAL ERROR: MEM_OVERFLOW'
  subStatus.value = 'FATAL'

  if (mainContainer.value) {
    applyShake(mainContainer.value, 15)
  }

  // Flash red background effect or similar could go here
  gsap.to('body', {
    backgroundColor: '#300000',
    duration: 0.1,
    yoyo: true,
    repeat: 3,
    onComplete: () => {
      gsap.set('body', { backgroundColor: '' })
    },
  })
}

const resolveError = () => {
  isError.value = false
  // Flash green/blue to signify recovery
  gsap.fromTo(mainContainer.value, { filter: 'brightness(2)' }, { filter: 'brightness(1)', duration: 0.5 })
}

const delay = (ms: number) => new Promise(r => setTimeout(r, ms))

onMounted(() => {
  if (uiStore.isHome()) return

  document.body.style.overflow = 'hidden'
  runLoaderSequence()
})

onUnmounted(() => {
  document.body.style.overflow = ''
})

// Computed visual styles
const circleColor = computed(() => isError.value ? '#FF003C' : '#FCEE0A')
const dropShadowColor = computed(() => isError.value ? 'rgba(255, 0, 60, 0.5)' : 'rgba(252, 238, 10, 0.5)')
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
      <!-- Background Grid / Decoration -->
      <div class="absolute inset-0 z-0 pointer-events-none opacity-20 bg-grid-pattern" />

      <!-- Main Loader Container -->
      <div class="relative z-10 scale-75 md:scale-100">
        <!-- Outer Rotating Ring (Decorative) -->
        <div
          class="absolute inset-0 rounded-full border border-cyber-gray/30 w-[300px] h-[300px] -m-[50px] animate-spin-slow"
          :class="{ 'border-cyber-red/50': isError }"
        />
        <div
          class="absolute inset-0 rounded-full border-t border-b border-cyber-blue/60 w-[340px] h-[340px] -m-[70px] animate-spin-reverse-slow"
          :class="{ 'border-cyber-red/80': isError }"
        />

        <!-- SVG Circle Progress -->
        <div class="relative w-[200px] h-[200px] flex items-center justify-center">
          <!-- SVG Container -->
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

        <!-- Decorative bits -->
        <div class="mt-4 flex gap-1 justify-center opacity-50">
          <span class="w-2 h-2 bg-current animate-ping" />
          <span class="w-2 h-2 bg-current animate-pulse" />
          <span class="w-2 h-2 bg-current" />
        </div>
      </div>

      <!-- Glitch Overlay (Only visible when isGlitching or isError) -->
      <div
        v-if="isGlitching || isError"
        class="absolute inset-0 z-20 pointer-events-none opacity-10 bg-cyber-red mix-blend-overlay glitch-overlay"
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
