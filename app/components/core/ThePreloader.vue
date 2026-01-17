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
    <div v-show="isHovering" class="absolute inset-0 z-[5] pointer-events-none rust-vignette"/>

    <!-- SVG Filter for Rust Texture -->
    <svg class="hidden">
      <filter id="rust-texture">
        <feTurbulence type="fractalNoise" baseFrequency="0.65" numOctaves="3" stitchTiles="stitch" />
        <feColorMatrix type="matrix" values="0 0 0 0 0.24  0 0 0 0 0.1  0 0 0 0 0.07  0 0 0 1 0" />
      </filter>
    </svg>

    <!-- Background Code Stream -->
    <div v-if="!isComplete" class="absolute inset-0 opacity-10 pointer-events-none overflow-hidden">
      <div v-for="(line, i) in codeLines" :key="i" class="code-line" :style="line.style">
        {{ line.char }}
      </div>
    </div>

    <!-- TERMINAL WRAPPER -->
    <div 
      v-if="!isComplete" 
      class="relative z-10 w-full h-full p-8 flex flex-col justify-end transition-opacity duration-1000"
    >
        <div ref="terminalRef" class="relative z-10 text-sm md:text-lg font-mono text-cyber-blue leading-relaxed whitespace-pre-wrap max-w-4xl mx-auto w-full">
            <div v-for="(log, index) in logs" :key="index" :class="{'text-cyber-red': log.isError, 'text-cyber-yellow': log.isWarning, 'shake': log.isImpact}">
                <span class="opacity-40 mr-2">[{{ log.time }}]</span>
                <span v-html="log.text"/>
            </div>
            <span class="animate-pulse inline-block w-2 h-5 bg-cyber-blue align-middle ml-1 shadow-[0_0_8px_#00F0FF]"/>
        </div>
    </div>

  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted, computed } from 'vue';
import { useUiStore } from '~/stores/ui';

const uiStore = useUiStore();

// UI State derived from Store
const isComplete = computed(() => uiStore.isHome());

const isHovering = ref(false);
const logs = ref<{time: string, text: string, isError?: boolean, isWarning?: boolean, isImpact?: boolean}[]>([]);
const terminalRef = ref<HTMLElement | null>(null);
const noiseCanvas = ref<HTMLCanvasElement | null>(null);
const codeLines = ref<{style: {left: string, animationDuration: string}, char: string}[]>([]);

let noiseId: number;

const languages = [
  { name: 'C', snippet: '#include <stdio.h>\nwhile(1) { *(int*)0xREALITY = 0; }', error: 'Segmentation fault: Core memory corrupted' },
  { name: 'JAVA', snippet: 'public static void main(String[] args) {\n  System.setSecurityManager(null);\n  Reality.shatter();\n}', error: 'java.lang.NullPointerException: RealityInstance not found' },
  { name: 'KOTLIN', snippet: 'fun main() = runBlocking {\n  launch { reality.emit(ShatterEvent()) }\n}', error: 'RealityLinkException: Coroutine scope leaked' },
  { name: 'REACT', snippet: 'useEffect(() => {\n  dispatch({ type: "SHATTER_REALITY" });\n}, []);', error: 'Error: Maximum update depth exceeded. Reality loop detected.' },
  { name: 'ANGULAR', snippet: 'this.reality$.pipe(take(1)).subscribe(\n  () => this.screen.break()\n);', error: 'NG0100: ExpressionChangedAfterItHasBeenCheckedError' }
];

const getRandomChar = () => String.fromCharCode(0x30A0 + Math.random() * 96); 

// TV Static Noise Generator
const setupNoise = () => {
  if (!noiseCanvas.value) return;
  const canvas = noiseCanvas.value;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const resize = () => {
    canvas.width = window.innerWidth / 4; 
    canvas.height = window.innerHeight / 4;
  };
  
  window.addEventListener('resize', resize);
  resize();

  const render = () => {
    if (isHovering.value) {
        const idata = ctx.createImageData(canvas.width, canvas.height);
        const buffer32 = new Uint32Array(idata.data.buffer);
        const len = buffer32.length;

        for (let i = 0; i < len; i++) {
          if (Math.random() < 0.5) buffer32[i] = 0xff000000;
          else buffer32[i] = 0xffffffff;
        }
        ctx.putImageData(idata, 0, 0);
    }
    noiseId = requestAnimationFrame(render);
  };

  render();
};

interface LogOptions {
  isError?: boolean;
  isWarning?: boolean;
  isImpact?: boolean;
}

const addLog = (text: string, options: LogOptions = {}) => {
  const now = new Date();
  const timeStr = `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}:${now.getSeconds().toString().padStart(2, '0')}.${now.getMilliseconds().toString().padStart(3, '0')}`;
  logs.value.push({ time: timeStr, text, ...options });
  
  if (terminalRef.value) {
    setTimeout(() => {
      if(terminalRef.value) {
          terminalRef.value.scrollTop = terminalRef.value.scrollHeight;
      }
    }, 10);
  }
};

const triggerImpact = () => {
  document.body.classList.add('shake-screen');
  setTimeout(() => document.body.classList.remove('shake-screen'), 300);
};

const startSequence = async () => {
  document.body.style.overflow = 'hidden';
  window.scrollTo(0, 0);

  const lang = languages[Math.floor(Math.random() * languages.length)]!;
  
  await delay(800);
  addLog(`INITIALIZING ${lang.name} INJECTION SEQUENCE...`);
  await delay(600);
  addLog(`TARGET LOCKED: <span class="text-white">DOM_MAIN_CONTAINER</span>`);
  await delay(800);
  
  addLog(`> ${lang.snippet}`);
  await delay(400);
  addLog(`EXECUTING...`, { isWarning: true });
  await delay(1000);
  triggerImpact();
  addLog(`ERROR: ${lang.error}`, { isError: true, isImpact: true });
  
  await delay(800);
  addLog(`RETRYING WITH FORCE PARAMETERS...`);
  await delay(600);
  
  addLog(`> ${lang.snippet} --force`);
  await delay(400);
  addLog(`OVERCLOCKING...`, { isWarning: true });
  await delay(1200);
  triggerImpact();
  addLog(`CRITICAL FAILURE: INTEGRITY AT 34%`, { isError: true, isImpact: true });
  
  await delay(800);
  addLog(`BYPASSING SAFETY PROTOCOLS...`);
  await delay(500);
  addLog(`INJECTING ZERO-DAY EXPLOIT...`);
  await delay(1500);
  
  addLog(`SYSTEM BREACH DETECTED.`, { isImpact: true });
  addLog(`<span class="text-cyber-green font-black text-3xl uppercase text-glow-green">Access Granted</span>`, { isImpact: true });
  
  await delay(1000);
  // SEQUENCE COMPLETE: Transition to Home
  uiStore.advanceToHome();
};

const delay = (ms: number) => new Promise(r => setTimeout(r, ms));

onMounted(() => {
  // If we revisit this page and store is already at HOME, don't restart sequence
  if (uiStore.isHome()) {
      return; 
  }

  // Generate code lines only on client to avoid hydration mismatch
  codeLines.value = Array.from({ length: 15 }, () => ({
    style: {
      left: `${Math.random() * 100}%`,
      animationDuration: `${0.5 + Math.random()}s`
    },
    char: getRandomChar()
  }));

  setupNoise();
  startSequence();
});

onUnmounted(() => {
  cancelAnimationFrame(noiseId);
  document.body.style.overflow = ''; // Ensure scroll is restored
});
</script>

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

.shake {
  animation: shake 0.5s cubic-bezier(.36,.07,.19,.97) both;
}

@keyframes shake {
  10%, 90% { transform: translate3d(-1px, 0, 0); }
  20%, 80% { transform: translate3d(2px, 0, 0); }
  30%, 50%, 70% { transform: translate3d(-4px, 0, 0); }
  40%, 60% { transform: translate3d(4px, 0, 0); }
}

.code-line {
  position: absolute;
  top: -20px;
  color: #00FF41;
  font-size: 14px;
  animation: fall linear infinite;
  writing-mode: vertical-rl;
}

@keyframes fall {
  to { transform: translateY(100vh); }
}

:global(.shake-screen) {
  animation: shake 0.3s ease-in-out;
}

.animate-pulse-slow {
    animation: pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite;
}

.text-glow-green {
  text-shadow: 0 0 12px #00FF41;
}
</style>