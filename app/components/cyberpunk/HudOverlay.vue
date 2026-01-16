<template>
  <div class="pointer-events-none absolute inset-0 z-20 w-full h-full overflow-hidden flex flex-col justify-between p-4 sm:p-6 md:p-8 mix-blend-screen font-cyber">
    
    <!-- Top Bar -->
    <div class="flex justify-between items-start">
      <!-- Top Left -->
      <div class="flex flex-col gap-1">
        <div class="flex items-center gap-2">
          <div class="w-2 h-2 bg-cyber-yellow animate-pulse-fast shadow-[0_0_8px_#FCEE0A]"/>
          <span class="text-[10px] sm:text-xs md:text-sm text-cyber-yellow tracking-[0.3em] font-bold uppercase">VERONICA_OS // V.2.0.77</span>
        </div>
        <div class="h-[1px] w-32 sm:w-48 bg-cyber-yellow/40 relative overflow-hidden">
          <div class="absolute inset-0 bg-cyber-yellow translate-x-[-100%] animate-[scan_2s_linear_infinite]"/>
        </div>
        <div class="flex gap-4">
          <span class="text-[9px] sm:text-[10px] text-cyber-blue opacity-70 tracking-tighter">STATUS: <span class="text-cyber-green animate-pulse">OPTIMAL</span></span>
          <span class="text-[9px] sm:text-[10px] text-cyber-blue opacity-70 tracking-tighter">SYSTEM: <span class="text-white">ENCRYPTED</span></span>
        </div>
      </div>

      <!-- Top Right (Clock/Coords) -->
      <div class="text-right flex flex-col items-end gap-2">
        <div class="font-cyber text-[10px] sm:text-xs text-cyber-red font-bold tracking-widest border border-cyber-red px-3 py-1 bg-cyber-red/10 shadow-[0_0_10px_rgba(255,0,60,0.3)]">
          REC ●
        </div>
        <div class="font-mono text-[9px] sm:text-[10px] text-cyber-blue flex flex-col items-end">
          <span>MEM_USE: {{ memoryUsage }}%</span>
          <span>NET_LATENCY: 12ms</span>
        </div>
      </div>
    </div>

    <!-- Middle Decoration (Hidden on mobile) -->
    <div class="hidden md:flex absolute top-1/2 left-4 -translate-y-1/2 flex-col gap-6 opacity-40">
       <div v-for="i in 8" :key="i" class="w-1 h-1 bg-cyber-blue shadow-[0_0_5px_#00F0FF]"/>
       <div class="w-[1px] h-32 bg-gradient-to-b from-transparent via-cyber-blue to-transparent"/>
    </div>
    
    <div class="hidden md:flex absolute top-1/2 right-4 -translate-y-1/2 flex-col gap-6 opacity-40 items-end">
       <div v-for="i in 8" :key="i" class="w-1 h-1 bg-cyber-yellow shadow-[0_0_5px_#FCEE0A]"/>
       <div class="w-[1px] h-32 bg-gradient-to-b from-transparent via-cyber-yellow to-transparent"/>
    </div>

    <!-- Bottom Bar -->
    <div class="flex justify-between items-end">
      <!-- Bottom Left -->
      <div class="flex flex-col gap-3">
        <div class="font-mono text-[9px] sm:text-[10px] text-cyber-yellow/80 max-w-[150px] sm:max-w-[200px] leading-tight p-2 border-l border-cyber-yellow/30 bg-cyber-yellow/5">
          CRITICAL ERROR: TIME_VORTEX_DETECTED<br>
          <span class="text-white">BYPASSING_PROTOCOL...</span>
        </div>
        <div class="flex gap-1">
          <div v-for="i in 10" :key="i" :class="['w-1 h-3', i < 7 ? 'bg-cyber-blue' : 'bg-cyber-blue/20']"/>
        </div>
      </div>

      <!-- Bottom Right -->
      <div class="flex items-end gap-3">
        <div class="flex flex-col items-end gap-1">
          <span class="font-cyber text-[9px] sm:text-xs text-white uppercase tracking-widest">
            UPLINK: <span class="text-cyber-green text-glow-green">STABLE</span>
          </span>
          <div class="flex gap-1 items-end">
            <div class="w-8 sm:w-12 h-1 bg-cyber-blue shadow-[0_0_5px_#00F0FF]"/>
            <div class="w-2 h-2 bg-cyber-blue"/>
            <div class="w-12 sm:w-20 h-1 bg-cyber-red/30"/>
          </div>
        </div>
        <!-- Corner Decoration -->
        <div class="w-4 h-4 sm:w-6 sm:h-6 border-r-2 border-b-2 border-cyber-yellow shadow-[4px_4px_8px_rgba(252,238,10,0.3)]"/>
      </div>
    </div>

    <!-- Scanlines Effect -->
    <div class="absolute inset-0 z-[-1] pointer-events-none bg-scanlines opacity-[0.05]"/>
    
    <!-- Vignette -->
    <div class="absolute inset-0 z-[-1] pointer-events-none bg-radial-vignette opacity-50"/>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue';

const memoryUsage = ref(42);

let interval: ReturnType<typeof setInterval> | undefined;

onMounted(() => {
  // Simulate fluctuating memory usage
  interval = setInterval(() => {
    memoryUsage.value = 30 + Math.floor(Math.random() * 40);
  }, 2000);
});

onUnmounted(() => {
  if (interval) clearInterval(interval);
});
</script>

<style scoped>
@keyframes scan {
  from { transform: translateX(-100%); }
  to { transform: translateX(100%); }
}

.bg-scanlines {
  background: linear-gradient(
    to bottom,
    transparent,
    transparent 50%,
    rgba(0, 0, 0, 0.5) 50%,
    rgba(0, 0, 0, 0.5)
  );
  background-size: 100% 4px;
}

.bg-radial-vignette {
  background: radial-gradient(circle, transparent 40%, rgba(0,0,0,0.8) 100%);
}

.text-glow-green {
  text-shadow: 0 0 8px #00FF41;
}
</style>