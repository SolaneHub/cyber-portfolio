<script setup lang="ts">
import { ref, onMounted, onUnmounted, computed } from 'vue'
import { useUiStore } from '~/stores/ui'
import { useCyberText } from '~/composables/useCyberText'
import gsap from 'gsap'

interface LogSegment {
  text: string
  class?: string
}

interface LogEntry {
  time: string
  segments: LogSegment[]
  isError?: boolean
  isWarning?: boolean
  isImpact?: boolean
}

type LogOptions = Pick<LogEntry, 'isError' | 'isWarning' | 'isImpact'>

const uiStore = useUiStore()

// UI State derived from Store
const isComplete = computed(() => uiStore.isHome())

const isHovering = ref(false)
const logs = ref<LogEntry[]>([])
const terminalRef = ref<HTMLElement | null>(null)
const noiseCanvas = ref<HTMLCanvasElement | null>(null)
const flashOverlay = ref<HTMLElement | null>(null)
const glitchOverlay = ref<HTMLElement | null>(null)
const codeLines = ref<{ left: string, char: string, opacity: number }[]>([])

const { applyShake } = useCyberText()

let noiseId: number

const languages = [
  { name: 'C', snippet: '#include <stdio.h>\nwhile(1) { *(int*)0xREALITY = 0; }', error: 'Segmentation fault: Core memory corrupted' },
  { name: 'JAVA', snippet: 'public static void main(String[] args) {\n  System.setSecurityManager(null);\n  Reality.shatter();\n}', error: 'java.lang.NullPointerException: RealityInstance not found' },
  { name: 'KOTLIN', snippet: 'fun main() = runBlocking {\n  launch { reality.emit(ShatterEvent()) }\n}', error: 'RealityLinkException: Coroutine scope leaked' },
  { name: 'REACT', snippet: 'useEffect(() => {\n  dispatch({ type: "SHATTER_REALITY" });\n}, []);', error: 'Error: Maximum update depth exceeded. Reality loop detected.' },
  { name: 'ANGULAR', snippet: 'this.reality$.pipe(take(1)).subscribe(\n  () => this.screen.break()\n);', error: 'NG0100: ExpressionChangedAfterItHasBeenCheckedError' },
]

const getRandomChar = () => String.fromCharCode(0x30A0 + Math.random() * 96)

const startCodeStream = () => {
  const lines = document.querySelectorAll('.code-line')
  lines.forEach((line, idx) => {
    const duration = 0.8 + Math.random() * 2.5 // Faster fall

    gsap.set(line, { y: -100 })

    const animateLine = () => {
      // Occasional speed burst
      const isFast = Math.random() > 0.7
      const currentDuration = isFast ? duration / 2 : duration

      gsap.fromTo(line,
        { y: -100 },
        {
          y: '110vh',
          duration: currentDuration,
          ease: 'none',
          onComplete: () => {
            if (codeLines.value[idx]) {
              codeLines.value[idx].char = getRandomChar()
              codeLines.value[idx].opacity = 0.1 + Math.random() * 0.5
            }
            animateLine()
          },
        },
      )
    }

    animateLine()

    setInterval(() => {
      if (codeLines.value[idx]) {
        codeLines.value[idx].char = getRandomChar()
      }
    }, 40 + Math.random() * 100)
  })
}

// TV Static Noise Generator
const setupNoise = () => {
  if (!noiseCanvas.value) return
  const canvas = noiseCanvas.value
  const ctx = canvas.getContext('2d')
  if (!ctx) return

  const resize = () => {
    canvas.width = window.innerWidth / 4
    canvas.height = window.innerHeight / 4
  }

  window.addEventListener('resize', resize)
  resize()

  const render = () => {
    if (isHovering.value) {
      const idata = ctx.createImageData(canvas.width, canvas.height)
      const buffer32 = new Uint32Array(idata.data.buffer)
      const len = buffer32.length

      for (let i = 0; i < len; i++) {
        if (Math.random() < 0.5) buffer32[i] = 0xff000000
        else buffer32[i] = 0xffffffff
      }
      ctx.putImageData(idata, 0, 0)
    }
    noiseId = requestAnimationFrame(render)
  }

  render()
}

/**
 * Parses a string with simplified HTML-like tags into segments.
 * Supported tags: <span class="...">...</span>
 */
const parseLogText = (fullText: string): LogSegment[] => {
  const segments: LogSegment[] = []
  let currentIndex = 0

  while (currentIndex < fullText.length) {
    const openTagStart = fullText.indexOf('<span class="', currentIndex)

    if (openTagStart === -1) {
      // No more tags, append rest as text
      const remaining = fullText.slice(currentIndex)
      if (remaining) segments.push({ text: remaining })
      break
    }

    // Append text before tag
    if (openTagStart > currentIndex) {
      segments.push({ text: fullText.slice(currentIndex, openTagStart) })
    }

    // Parse class
    const classStart = openTagStart + 13 // length of '<span class="'
    const classEnd = fullText.indexOf('">', classStart)

    if (classEnd === -1) {
      // Malformed, treat as text
      segments.push({ text: fullText.slice(openTagStart) })
      break
    }

    const className = fullText.slice(classStart, classEnd)
    const contentStart = classEnd + 2
    const closeTag = '</span>'
    const closeTagStart = fullText.indexOf(closeTag, contentStart)

    if (closeTagStart === -1) {
      // Malformed closing
      segments.push({ text: fullText.slice(openTagStart) })
      break
    }

    const content = fullText.slice(contentStart, closeTagStart)
    segments.push({ text: content, class: className })

    currentIndex = closeTagStart + closeTag.length
  }

  return segments
}

const addLog = async (text: string, options: LogOptions = {}) => {
  const now = new Date()
  const timeStr = `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}:${now.getSeconds().toString().padStart(2, '0')}.${now.getMilliseconds().toString().padStart(3, '0')}`

  // Parse the full text structure first
  const targetSegments = parseLogText(text)

  // Create entry with empty segments structure
  const logEntry: LogEntry = {
    time: timeStr,
    segments: [],
    ...options,
  }
  logs.value.push(logEntry)

  const currentLog = logs.value[logs.value.length - 1]
  if (!currentLog) return

  const typingSpeed = options.isError ? 2 : 6 // Significantly faster

  // Animate typing segment by segment
  for (const segment of targetSegments) {
    // Add new empty segment
    currentLog.segments.push({ text: '', class: segment.class })
    const currentSegmentIndex = currentLog.segments.length - 1
    const currentSegment = currentLog.segments[currentSegmentIndex]

    if (!currentSegment) continue

    // Type characters into this segment
    for (const char of segment.text) {
      currentSegment.text += char

      if (terminalRef.value) {
        terminalRef.value.scrollTop = terminalRef.value.scrollHeight
      }

      await delay(typingSpeed)
    }
  }
}

const triggerImpact = (severity: 'light' | 'heavy' = 'light') => {
  const intensity = severity === 'heavy' ? 25 : 12
  applyShake(document.body, intensity)

  if (flashOverlay.value) {
    gsap.fromTo(flashOverlay.value,
      { opacity: severity === 'heavy' ? 0.8 : 0.3 },
      { opacity: 0, duration: 0.4, ease: 'power2.out' },
    )
  }

  if (glitchOverlay.value && severity === 'heavy') {
    gsap.fromTo(glitchOverlay.value,
      { opacity: 1 },
      { opacity: 0, duration: 0.6, ease: 'rough({ strength: 2, points: 20 })' },
    )
  }
}

const startSequence = async () => {
  document.body.style.overflow = 'hidden'
  window.scrollTo(0, 0)

  const lang = languages[Math.floor(Math.random() * languages.length)]!

  await delay(400)
  await addLog(`INITIALIZING ${lang.name} INJECTION SEQUENCE...`)
  await delay(200)
  await addLog('TARGET LOCKED: <span class="text-white">DOM_MAIN_CONTAINER</span>')
  await delay(300)

  await addLog(`> ${lang.snippet}`)
  await delay(200)
  await addLog('EXECUTING...', { isWarning: true })
  await delay(600)
  triggerImpact('light')
  await addLog(`ERROR: ${lang.error}`, { isError: true, isImpact: true })

  await delay(400)
  await addLog('RETRYING WITH FORCE PARAMETERS...')
  await delay(300)

  await addLog(`> ${lang.snippet} --force`)
  await delay(200)
  await addLog('OVERCLOCKING...', { isWarning: true })
  await delay(800)
  triggerImpact('heavy')
  await addLog('CRITICAL FAILURE: INTEGRITY AT 34%', { isError: true, isImpact: true })

  await delay(400)
  await addLog('BYPASSING SAFETY PROTOCOLS...')
  await delay(300)
  await addLog('INJECTING ZERO-DAY EXPLOIT...')
  await delay(800)

  triggerImpact('light')
  await addLog('SYSTEM BREACH DETECTED.', { isImpact: true })
  await addLog('<span class="text-cyber-green font-black text-3xl uppercase text-glow-green">Access Granted</span>', { isImpact: true })

  await delay(600)
  // SEQUENCE COMPLETE: Transition to Home
  uiStore.advanceToHome()
}

const delay = (ms: number) => new Promise(r => setTimeout(r, ms))

onMounted(() => {
  // If we revisit this page and store is already at HOME, don't restart sequence
  if (uiStore.isHome()) {
    return
  }

  // Generate code lines only on client to avoid hydration mismatch
  codeLines.value = Array.from({ length: 25 }, () => ({
    left: `${Math.random() * 100}%`,
    char: getRandomChar(),
    opacity: 0.1 + Math.random() * 0.5,
  }))

  // Wait for next tick to ensure DOM is ready for GSAP
  setTimeout(() => {
    startCodeStream()
  }, 0)

  setupNoise()
  startSequence()
})

onUnmounted(() => {
  cancelAnimationFrame(noiseId)
  document.body.style.overflow = '' // Ensure scroll is restored
})
</script>

<template>
  <div
    v-if="!isComplete"
    class="fixed inset-0 z-[100] bg-cyber-black overflow-hidden flex items-center justify-center transition-all duration-500 font-cyber"
  >
    <!-- TV STATIC NOISE CANVAS (Only on direct path hover) -->
    <canvas
      v-show="isHovering"
      ref="noiseCanvas"
      class="absolute inset-0 z-0 opacity-100 mix-blend-screen pointer-events-none w-full h-full object-cover"
    />

    <!-- RUST & GRIME OVERLAY (Only on direct path hover) -->
    <div
      v-show="isHovering"
      class="absolute inset-0 z-[5] pointer-events-none rust-vignette"
    />

    <!-- SVG Filter for Rust Texture -->
    <svg class="hidden">
      <filter :id="'rust-texture'">
        <feTurbulence
          type="fractalNoise"
          baseFrequency="0.65"
          numOctaves="3"
          stitchTiles="stitch"
        />
        <feColorMatrix
          type="matrix"
          values="0 0 0 0 0.24  0 0 0 0 0.1  0 0 0 0 0.07  0 0 0 1 0"
        />
      </filter>
    </svg>

    <!-- Background Code Stream -->
    <div
      v-if="!isComplete"
      class="absolute inset-0 opacity-20 pointer-events-none overflow-hidden"
    >
      <div
        v-for="(line, i) in codeLines"
        :key="i"
        class="code-line"
        :style="{ left: line.left, opacity: line.opacity }"
      >
        {{ line.char }}
      </div>
    </div>

    <!-- IMPACT FLASH OVERLAY -->
    <div
      ref="flashOverlay"
      class="absolute inset-0 z-[80] pointer-events-none bg-white opacity-0"
    />
    <div
      ref="glitchOverlay"
      class="absolute inset-0 z-[70] pointer-events-none bg-cyber-red/20 opacity-0 mix-blend-overlay"
    />

    <!-- TERMINAL WRAPPER -->
    <div
      v-if="!isComplete"
      class="relative z-10 w-full h-full p-8 flex flex-col justify-end transition-opacity duration-1000"
    >
      <div
        ref="terminalRef"
        class="relative z-10 text-sm md:text-lg font-mono text-cyber-blue leading-relaxed whitespace-pre-wrap max-w-4xl mx-auto w-full"
      >
        <div
          v-for="(log, index) in logs"
          :key="index"
          :class="{ 'text-cyber-red': log.isError, 'text-cyber-yellow': log.isWarning, 'shake': log.isImpact }"
        >
          <span class="opacity-40 mr-2">[{{ log.time }}]</span>
          <span
            v-for="(segment, sIdx) in log.segments"
            :key="sIdx"
            :class="segment.class"
          >{{ segment.text }}</span>
        </div>
        <span class="animate-pulse inline-block w-2 h-5 bg-cyber-blue align-middle ml-1 shadow-[0_0_8px_#00F0FF]" />
      </div>
    </div>
  </div>
</template>

<style scoped>
.rust-vignette {
  background:
    radial-gradient(circle at 0% 0%, #3d1a11 0%, transparent 35%),
    radial-gradient(circle at 100% 0%, #3d1a11 0%, transparent 35%),
    radial-gradient(circle at 0% 100%, #3d1a11 0%, transparent 35%),
    radial-gradient(circle at 100% 100%, #3d1a11 0%, transparent 35%),
    linear-gradient(to bottom, rgba(0,0,0,0.8) 0%, transparent 15%, transparent 85%, rgba(0,0,0,0.8) 100%),
    linear-gradient(to right, rgba(0,0,0,0.8) 0%, transparent 15%, transparent 85%, rgba(0,0,0,0.8) 100%);
  mix-blend-mode: multiply;
}

.rust-vignette::after {
  content: "";
  position: absolute;
  inset: 0;
  filter: url(#rust-texture);
  opacity: 0.4;
  mix-blend-mode: overlay;
}

.code-line {
  position: absolute;
  top: 0;
  color: #00FF41;
  font-size: 14px;
  writing-mode: vertical-rl;
  text-shadow: 0 0 8px rgba(0, 255, 65, 0.5);
}

.animate-pulse-slow {
    animation: pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite;
}

.text-glow-green {
  text-shadow: 0 0 12px #00FF41;
}
</style>
