<template>
  <div 
    class="fixed inset-0 z-[9999] pointer-events-none overflow-hidden flex flex-col items-center justify-center font-cyber mix-blend-normal"
    :style="{ opacity: intensity > 0.1 ? 1 : 0 }"
  >
    <!-- Background Red Tint & Scanlines -->
    <div 
      class="absolute inset-0 bg-cyber-red/10 z-0 bg-scanlines"
      :style="{ opacity: intensity * 0.8 }"
    ></div>

    <!-- Glitch Noise / Grain -->
    <div 
      class="absolute inset-0 bg-noise opacity-20 z-0"
      :style="{ opacity: intensity * 0.3 }"
    ></div>

    <!-- Scrolling Code Columns (Matrix style but red) -->
    <div class="absolute inset-0 flex justify-between px-4 opacity-40 z-0">
      <div v-for="col in 8" :key="col"
           class="hidden md:block w-8 text-[10px] sm:text-xs text-cyber-red/50 font-mono text-center overflow-hidden"
           :style="{ transform: `translateY(${progress * (col % 2 === 0 ? 10 : -10)}px)` }"
      >
        <div class="animate-pulse">
            {{ generateHexColumn() }}
        </div>
      </div>
    </div>

    <!-- Center Content -->
    <div class="relative z-10 flex flex-col items-center gap-6 sm:gap-8 transform scale-75 sm:scale-100 transition-all duration-300"
         :style="{
           transform: `scale(${1 + intensity * 0.1})`,
           filter: `blur(${(1 - intensity) * 10}px)`
         }"
    >
      <!-- Warning Header -->
      <div class="flex flex-col items-center gap-2">
         <div class="text-cyber-red font-bold tracking-[0.5em] animate-pulse text-sm sm:text-base border border-cyber-red px-4 py-1">
           // SYSTEM_ALERT //
         </div>
         <h1 class="text-5xl sm:text-7xl md:text-9xl font-black text-cyber-red tracking-tighter uppercase animate-glitch-1 text-glow-red text-center leading-none">
           VIOLATION<br>
           PROTOCOL
         </h1>
      </div>

      <!-- Interactive Hacking UI -->
      <div class="w-[300px] sm:w-[500px] flex flex-col items-center gap-4 pointer-events-auto">

        <!-- Hacking Button (The "Player Action") -->
        <button
          v-if="progress < 100"
          @click="$emit('hack')"
          class="group relative px-8 py-3 bg-cyber-red/10 border border-cyber-red hover:bg-cyber-red hover:text-black transition-all duration-200 overflow-hidden"
        >
          <span class="relative z-10 font-cyber font-bold tracking-widest text-lg animate-pulse group-hover:animate-none">
            INITIALIZE_BREACH
          </span>
          <!-- Button Glitch BG -->
          <div class="absolute inset-0 bg-cyber-red translate-y-full group-hover:translate-y-0 transition-transform duration-200"></div>
        </button>

        <div v-else class="text-cyber-green font-bold text-2xl text-glow-green tracking-widest animate-bounce">
          ACCESS GRANTED
        </div>

        <!-- Progress Stats -->
        <div class="w-full flex flex-col gap-2 opacity-80">
          <div class="flex justify-between text-cyber-red font-mono text-xs sm:text-sm">
            <span>TARGET: MAINFRAME_ROOT</span>
            <span>BRUTE_FORCE: {{ Math.min(100, Math.floor(progress)) }}%</span>
          </div>

          <!-- Progress Bar -->
          <div class="h-4 sm:h-6 w-full border border-cyber-red/50 bg-black/50 p-[2px] relative overflow-hidden">
            <div class="h-full bg-cyber-red shadow-[0_0_10px_#ff003c] transition-all duration-100 ease-out"
                 :style="{ width: `${progress}%` }"
            ></div>
            <div class="absolute inset-0 flex">
               <div v-for="i in 20" :key="i" class="flex-1 border-r border-black/20"></div>
            </div>
          </div>
        </div>

      </div>

      <!-- Big Lock / Unlock Icon -->
      <div class="mt-4 pointer-events-auto cursor-pointer" @click="$emit('hack')">
         <div v-if="progress < 100" class="w-16 h-16 sm:w-24 sm:h-24 border-4 border-cyber-red flex items-center justify-center rounded-full animate-spin-slow opacity-80 hover:scale-110 transition-transform">
            <div class="w-8 h-8 sm:w-12 sm:h-12 bg-cyber-red mask-lock"></div>
         </div>
         <div v-else class="w-16 h-16 sm:w-24 sm:h-24 border-4 border-cyber-green flex items-center justify-center rounded-full text-cyber-green animate-pulse">
            <svg class="w-10 h-10 sm:w-16 sm:h-16" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path></svg>
         </div>
      </div>
    </div>

    <!-- Error Messages appearing at random spots -->
    <div class="absolute inset-0 pointer-events-none">
       <div v-if="intensity > 0.3" class="absolute top-[20%] left-[10%] text-cyber-red font-mono text-xs border border-cyber-red p-1 bg-black/80">
          ERR_CONNECTION_REFUSED
       </div>
       <div v-if="intensity > 0.6" class="absolute bottom-[30%] right-[15%] text-cyber-red font-mono text-xs border border-cyber-red p-1 bg-black/80">
          FIREWALL_BREACHED
       </div>
        <div v-if="intensity > 0.8" class="absolute top-[60%] left-[20%] text-cyber-red font-mono text-xs border border-cyber-red p-1 bg-black/80">
          ROOT_ACCESS: PENDING
       </div>
    </div>

  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';

const props = withDefaults(defineProps({
  intensity: { type: Number, default: 0 },
  progress: { type: Number, default: 0 }
}), {
  intensity: 0,
  progress: 0
});

onMounted(() => {
  console.log('ViolationOverlay mounted!');
});

const generateHexColumn = () => {
    // Generate a static string of hex for display
    let str = "";
    for(let i=0; i<30; i++) {
        str += Math.floor(Math.random()*255).toString(16).toUpperCase().padStart(2, '0') + " ";
        if(i % 2 === 0) str += "\n";
    }
    return str;
}
</script>

<style scoped>
.mask-lock {
  mask-image: url("data:image/svg+xml;utf8,<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"black\"><path d=\"M12 2C9.243 2 7 4.243 7 7v3H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8a2 2 0 0 0-2-2h-1V7c0-2.757-2.243-5-5-5zm0 2c1.654 0 3 1.346 3 3v3H9V7c0-1.654 1.346-3 3-3zm0 10a2 2 0 1 1 0-4 2 2 0 0 1 0 4z"/></svg>");
  mask-repeat: no-repeat;
  mask-position: center;
  mask-size: contain;
  background-color: currentColor;
}

.bg-scanlines {
  background: repeating-linear-gradient(
    0deg,
    transparent,
    transparent 2px,
    rgba(255, 0, 60, 0.2) 3px,
    rgba(255, 0, 60, 0.2) 3px
  );
  background-size: 100% 4px;
}

.animate-spin-slow {
  animation: spin 3s linear infinite;
}

@keyframes spin {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}
</style>