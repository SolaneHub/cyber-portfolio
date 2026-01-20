<script setup lang="ts">
defineProps<{
  images: string[];
}>();
</script>

<template>
  <div class="gallery-section relative z-[60] w-full bg-cyber-black py-64 lg:py-96 min-h-screen">
    <div class="gallery-container w-full flex justify-center pb-20 mt-0">
      <div class="relative w-full max-w-4xl h-[400px] lg:h-[600px] flex justify-center items-center">
        <div 
          v-for="(img, idx) in images" 
          :key="idx"
          class="gallery-frame absolute hover:z-[150] group/frame"
          :style="{
            zIndex: idx + 10
          }"
        >
          <!-- Frame Container -->
          <div class="relative p-2 bg-cyber-black border border-white/10 shadow-[0_0_30px_rgba(0,0,0,0.5)] group-hover/frame:border-cyber-blue/50 group-hover/frame:shadow-[0_0_40px_rgba(0,243,255,0.2)] transition-colors duration-300">
            <div class="absolute top-0 left-0 w-full p-1 flex justify-between items-center opacity-40 group-hover/frame:opacity-100 transition-opacity">
               <span class="text-[6px] font-mono text-white tracking-tighter">IMG_0{{ idx + 1 }}.RAW</span>
               <span class="text-[6px] font-mono text-cyber-blue">SECURED</span>
            </div>
            
            <div class="w-48 lg:w-80 aspect-[4/5] lg:aspect-[3/4] overflow-hidden bg-white/5">
              <img 
                :src="img" 
                class="w-full h-full object-cover grayscale opacity-70 group-hover/frame:grayscale-0 group-hover/frame:opacity-100 transition-all duration-700"
              />
            </div>

            <div class="mt-1 flex justify-between items-end opacity-20 group-hover/frame:opacity-80 transition-opacity">
              <div class="flex gap-0.5">
                <div v-for="i in 3" :key="i" class="w-1 h-1 bg-cyber-blue/40"></div>
              </div>
              <span class="text-[5px] font-mono">NODE_0{{ idx }}</span>
            </div>

            <div class="absolute -top-1 -left-1 w-2 h-2 border-t border-l border-white/20 group-hover/frame:border-cyber-blue transition-colors"></div>
            <div class="absolute -bottom-1 -right-1 w-2 h-2 border-b border-r border-white/20 group-hover/frame:border-cyber-blue transition-colors"></div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
@keyframes loading {
  0% { transform: translateX(-100%); }
  100% { transform: translateX(100%); }
}

@keyframes scrollText {
  0% { transform: translateX(100%); }
  100% { transform: translateX(-150%); }
}

@keyframes scanner {
  0% { transform: translateY(0); opacity: 0; }
  10% { opacity: 1; }
  90% { opacity: 1; }
  100% { transform: translateY(100vh); opacity: 0; }
}
</style>
