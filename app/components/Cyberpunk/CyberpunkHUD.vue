<template>
  <div class="pointer-events-none absolute inset-0 z-20 w-full h-full overflow-hidden flex flex-col justify-between p-4 md:p-8 mix-blend-screen">
    
    <!-- Top Bar -->
    <div class="flex justify-between items-start">
      <!-- Top Left -->
      <div class="flex flex-col gap-1">
        <div class="flex items-center gap-2">
          <div class="w-2 h-2 bg-[#FCEE0A] animate-pulse"></div>
          <span class="font-mono text-xs md:text-sm text-[#FCEE0A] tracking-widest">VERONICA_OS // V.2.0.77</span>
        </div>
        <div class="h-[1px] w-32 bg-[#FCEE0A]/50"></div>
        <span class="font-mono text-[10px] text-cyan-400 opacity-70">NETRUNNER DETECTED</span>
      </div>

      <!-- Top Right (Clock/Coords) -->
      <div class="text-right">
        <div class="font-mono text-xs text-[#ff003c] font-bold tracking-widest border border-[#ff003c] px-2 py-1">
          REC ●
        </div>
        <div class="font-mono text-[10px] text-cyan-400 mt-1">
          MEM: {{ memoryUsage }}%
        </div>
      </div>
    </div>

    <!-- Center Crosshair (Subtle) -->
    <div class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[200px] h-[200px] opacity-10 pointer-events-none">
      <div class="absolute top-0 left-1/2 -translate-x-1/2 w-[1px] h-4 bg-white"></div>
      <div class="absolute bottom-0 left-1/2 -translate-x-1/2 w-[1px] h-4 bg-white"></div>
      <div class="absolute left-0 top-1/2 -translate-y-1/2 w-4 h-[1px] bg-white"></div>
      <div class="absolute right-0 top-1/2 -translate-y-1/2 w-4 h-[1px] bg-white"></div>
      <div class="border border-white/20 rounded-full w-full h-full"></div>
    </div>

    <!-- Bottom Bar -->
    <div class="flex justify-between items-end">
      <!-- Bottom Left -->
      <div class="font-mono text-[10px] text-[#FCEE0A] max-w-[150px] leading-tight opacity-60">
        WARNING: UNSTABLE REALITY DETECTED.<br>
        PROCEED WITH CREATIVITY.
      </div>

      <!-- Bottom Right -->
      <div class="flex items-end gap-2">
        <div class="flex flex-col items-end gap-1">
          <span class="font-mono text-xs text-white">CONNECTION: <span class="text-[#FCEE0A]">SECURE</span></span>
          <div class="flex gap-1">
            <div class="w-8 h-1 bg-cyan-500"></div>
            <div class="w-1 h-1 bg-cyan-500"></div>
            <div class="w-1 h-1 bg-cyan-500"></div>
            <div class="w-16 h-1 bg-red-500/50"></div>
          </div>
        </div>
        <!-- Corner Decoration -->
        <div class="w-4 h-4 border-r-2 border-b-2 border-[#FCEE0A]"></div>
      </div>
    </div>

    <!-- Scanlines Effect -->
    <div class="absolute inset-0 z-[-1] pointer-events-none bg-scanlines opacity-[0.03]"></div>
    
    <!-- Vignette -->
    <div class="absolute inset-0 z-[-1] pointer-events-none bg-radial-vignette opacity-40"></div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue';

const memoryUsage = ref(42);

let interval: any;

onMounted(() => {
  // Simulate fluctuating memory usage
  interval = setInterval(() => {
    memoryUsage.value = 30 + Math.floor(Math.random() * 40);
  }, 2000);
});

onUnmounted(() => {
  clearInterval(interval);
});
</script>

<style scoped>
.bg-scanlines {
  background: linear-gradient(
    to bottom,
    rgba(255, 255, 255, 0),
    rgba(255, 255, 255, 0) 50%,
    rgba(0, 0, 0, 0.2) 50%,
    rgba(0, 0, 0, 0.2)
  );
  background-size: 100% 4px;
}

.bg-radial-vignette {
  background: radial-gradient(circle, transparent 60%, black 100%);
}
</style>
