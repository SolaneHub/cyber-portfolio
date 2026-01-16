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
    <div v-if="!showLogo" class="absolute inset-0 opacity-10 pointer-events-none overflow-hidden">
      <div v-for="(line, i) in codeLines" :key="i" class="code-line" :style="line.style">
        {{ line.char }}
      </div>
    </div>

    <!-- TERMINAL WRAPPER -->
    <div 
      v-if="!isShattering" 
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

    <!-- SPAWNED SIVA FRAGMENTS -->
    <div
v-for="logo in spawnedLogos" :key="logo.id" 
         class="absolute z-40 pointer-events-none transition-all duration-500 animate-in fade-in zoom-in"
         :style="{
            left: logo.x + '%',
            top: logo.y + '%',
            transform: `translate(-50%, -50%) rotate(${logo.rotation}deg) scale(${logo.scale})`
         }">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 201 251" :width="logo.size" :height="logo.size" class="drop-shadow-[0_0_10px_rgba(255,0,60,0.8)]">
            <path d="M53 40.8c-16.8 16.9-33.6 34-37.5 38L8.6 86h53.8l17.8-17.7L98 50.6V10H83.5L53 40.8zM103 30.2v20.3l16.7 16.7L136.5 84l-16.8 16.8-16.7 16.8.2 27.7.3 27.8 45-44.5 45-44.4-37-37.1-37-37.1H103v20.2zM34.8 114.7 8 141.5v53l27-27 27-27-.2-26.3-.3-26.2-26.7 26.7zM147.8 135.7 103 180.5l.1 13c.1 7.2.4 18.9.8 26.2l.6 13.2 44.3-44.1 44.2-44-.2-26.9-.3-26.9-44.7 44.7z" fill="#FF003C" />
        </svg>
    </div>

    <!-- SIVA CORE LOGO -->
    <div 
        v-if="showLogo"
        class="relative z-50 cursor-default transition-all duration-1000 transform flex flex-col items-center justify-center"
        :class="[showLogo ? 'opacity-100 scale-100' : 'opacity-0 scale-50']"
    >
        <div class="relative">
            <svg 
                xmlns="http://www.w3.org/2000/svg" 
                version="1.0" 
                viewBox="0 0 201 251"
                width="240"
                height="300"
                class="drop-shadow-[0_0_25px_rgba(255,0,60,0.9)]"
            >
                <path 
                    d="M53 40.8c-16.8 16.9-33.6 34-37.5 38L8.6 86h53.8l17.8-17.7L98 50.6V10H83.5L53 40.8zM103 30.2v20.3l16.7 16.7L136.5 84l-16.8 16.8-16.7 16.8.2 27.7.3 27.8 45-44.5 45-44.4-37-37.1-37-37.1H103v20.2zM34.8 114.7 8 141.5v53l27-27 27-27-.2-26.3-.3-26.2-26.7 26.7zM147.8 135.7 103 180.5l.1 13c.1 7.2.4 18.9.8 26.2l.6 13.2 44.3-44.1 44.2-44-.2-26.9-.3-26.9-44.7 44.7z"
                    fill="#FF003C"
                    class="cursor-crosshair pointer-events-auto active:scale-95 transition-transform"
                    :class="{ 'animate-pulse-slow': !isHovering }"
                    @mouseenter="isHovering = true"
                    @mouseleave="isHovering = false"
                    @click="startExponentialInfection"
                />
            </svg>

            <!-- Hover Glow Effect -->
            <div v-if="isHovering" class="absolute inset-0 bg-cyber-red blur-[100px] opacity-40 animate-ping -z-10 pointer-events-none"/>
        </div>
        
        <!-- Interaction Prompt -->
        <div v-if="showLogo" class="absolute -bottom-24 left-1/2 -translate-x-1/2 w-full text-center font-cyber text-[10px] text-cyber-red tracking-[0.5em] uppercase animate-pulse pointer-events-none font-bold">
            {{ isHovering ? '!! INJECT_SIVA_DENSITY !!' : 'ESTABLISH_LINK' }}
        </div>
    </div>

  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted, computed } from 'vue';
import { useUiStore } from '~/stores/uiStore';

const uiStore = useUiStore();

// UI State derived from Store
const isComplete = computed(() => uiStore.isHome());
const isShattering = computed(() => uiStore.isSivaLogo() || uiStore.isHome()); // Shattering happens when transitioning to Logo
const showLogo = computed(() => uiStore.isSivaLogo());

const isHovering = ref(false);
const logs = ref<{time: string, text: string, isError?: boolean, isWarning?: boolean, isImpact?: boolean}[]>([]);
const terminalRef = ref<HTMLElement | null>(null);
const noiseCanvas = ref<HTMLCanvasElement | null>(null);
const spawnedLogos = ref<{id: number, x: number, y: number, size: number, scale: number, rotation: number}[]>([]);
const codeLines = ref<{style: {left: string, animationDuration: string}, char: string}[]>([]);

let noiseId: number;
let logoCounter = 0;
let infectionActive = false;

const languages = [
  { name: 'C', snippet: '#include <stdio.h>\nwhile(1) { *(int*)0xREALITY = 0; }', error: 'Segmentation fault: Core memory corrupted' },
  { name: 'JAVA', snippet: 'public static void main(String[] args) {\n  System.setSecurityManager(null);\n  Reality.shatter();\n}', error: 'java.lang.NullPointerException: RealityInstance not found' },
  { name: 'KOTLIN', snippet: 'fun main() = runBlocking {\n  launch { reality.emit(ShatterEvent()) }\n}', error: 'RealityLinkException: Coroutine scope leaked' },
  { name: 'REACT', snippet: 'useEffect(() => {\n  dispatch({ type: "SHATTER_REALITY" });\n}, []);', error: 'Error: Maximum update depth exceeded. Reality loop detected.' },
  { name: 'ANGULAR', snippet: 'this.reality$.pipe(take(1)).subscribe(\n  () => this.screen.break()\n);', error: 'NG0100: ExpressionChangedAfterItHasBeenCheckedError' }
];

const getRandomChar = () => String.fromCharCode(0x30A0 + Math.random() * 96); 

const spawnSingleLogo = () => {
    spawnedLogos.value.push({
        id: logoCounter++,
        x: Math.random() * 100,
        y: Math.random() * 100,
        size: 15 + Math.random() * 40,
        scale: 0.4 + Math.random() * 0.8,
        rotation: Math.random() * 360
    });
};

const startExponentialInfection = async () => {
    if (infectionActive) return;
    infectionActive = true;
    
    triggerImpact();
    spawnSingleLogo();
    
    await delay(1500);
    
    let currentDelay = 400;
    let spawnBatch = 1;
    const MAX_LOGOS = 50;

    const runInfectionStep = () => {
        if (spawnedLogos.value.length >= MAX_LOGOS) {
            triggerImpact();
            // SEQUENCE COMPLETE: Transition to Home
            uiStore.advanceToHome();
            return;
        }

        for(let i = 0; i < Math.ceil(spawnBatch); i++) {
            if (spawnedLogos.value.length < MAX_LOGOS) {
                spawnSingleLogo();
            }
        }

        spawnBatch *= 1.4;
        currentDelay = Math.max(50, currentDelay * 0.7);
        
        if (spawnedLogos.value.length % 5 === 0) triggerImpact();

        setTimeout(runInfectionStep, currentDelay);
    };

    runInfectionStep();
};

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
  
  // SEQUENCE STEP 1 DONE: Show Logo
  uiStore.advanceToLogo();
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