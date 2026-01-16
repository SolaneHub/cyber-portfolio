<template>
  <section class="relative w-full bg-cyber-black text-white py-12 md:py-32 px-6 md:px-16 overflow-hidden" :style="{ backgroundColor: 'var(--cyber-black)' }">
    
    <div class="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-center">
      
      <!-- Left Column: Image / Avatar Placeholder -->
      <div class="relative group max-w-md mx-auto lg:max-w-none w-full">
        <!-- Frame Decoration -->
        <div class="absolute -inset-4 border border-cyber-blue/20 opacity-50 clip-cyber-both pointer-events-none" :style="{ borderColor: 'rgba(0, 240, 255, 0.2)' }"/>
        <div class="absolute -inset-4 border-l-2 border-t-2 border-cyber-blue w-12 h-12 pointer-events-none" :style="{ borderColor: 'var(--cyber-blue)' }"/>
        <div class="absolute -bottom-4 -right-4 border-r-2 border-b-2 border-cyber-yellow w-12 h-12 pointer-events-none" :style="{ borderColor: 'var(--cyber-yellow)' }"/>

        <!-- Glitch Image Container -->
        <div class="relative w-full aspect-[4/5] bg-cyber-gray overflow-hidden grayscale group-hover:grayscale-0 transition-all duration-500 clip-cyber">
           <!-- Placeholder Gradient - Replace with your photo -->
           <div class="absolute inset-0 bg-gradient-to-br from-cyber-gray to-black opacity-60"/>
           
           <!-- Cyber Grid -->
           <div class="absolute inset-0 bg-grid opacity-20 pointer-events-none"/>
           
           <!-- Glitch Overlay elements -->
           <div class="absolute inset-0 bg-scanlines opacity-30 pointer-events-none"/>
           <div class="absolute top-1/2 left-0 w-full h-[1px] bg-cyber-blue shadow-[0_0_10px_#00F0FF] opacity-0 group-hover:opacity-100 group-hover:animate-glitch-line" :style="{ backgroundColor: 'var(--cyber-blue)' }"/>
           
           <div class="absolute inset-0 flex flex-col items-center justify-center font-cyber text-xs tracking-[0.4em] text-cyber-blue/40 group-hover:text-cyber-blue transition-colors">
             <span class="animate-pulse">[ OPERATOR_001 ]</span>
             <span class="text-[8px] mt-2 opacity-50">DNA_SCAN_PENDING...</span>
           </div>
        </div>
      </div>

      <!-- Right Column: Text Content -->
      <div class="flex flex-col gap-6 md:gap-8 relative z-10 text-center lg:text-left items-center lg:items-start font-cyber">
        
        <!-- Header -->
        <div class="flex items-center gap-4">
          <div class="w-3 h-3 bg-cyber-yellow shadow-[0_0_12px_#FCEE0A]" :style="{ backgroundColor: 'var(--cyber-yellow)' }"/>
          <h2 class="text-xs md:text-sm tracking-[0.3em] text-cyber-yellow uppercase font-black" :style="{ color: 'var(--cyber-yellow)' }">
            PROTOCOL // IDENTITY_VERIFICATION
          </h2>
        </div>

        <!-- Main Title -->
        <h3 class="text-[clamp(2rem,6vw,4.5rem)] font-black leading-[1] md:leading-none uppercase tracking-tighter">
          Human soul,<br>
          <span class="text-transparent stroke-cyber text-glow-blue" :style="{ color: 'transparent' }">Digital native.</span>
        </h3>

        <!-- Bio Text -->
        <div class="font-mono text-gray-400 text-sm md:text-base lg:text-lg leading-relaxed max-w-xl space-y-4 md:space-y-6 text-left">
          <p>
            <span class="text-cyber-blue opacity-80">EXEC_COMMAND:</span> LOAD_BIO_MODULE --VERBOSE
          </p>
          <p>
            I am <span class="text-cyber-blue" :style="{ color: 'var(--cyber-blue)' }">Veronica</span>, a high-frequency developer specialized in bridging the gap between raw machine logic and visceral human experience. I don't just build interfaces; I architect digital realities.
          </p>
          <p>
            My stack is a lethal combination of precision and creativity. Every line of code is an optimization of reality. Ready to breach the next frontier?
          </p>
        </div>

        <!-- Stats / Tech Bits -->
        <div class="grid grid-cols-2 gap-4 md:gap-8 mt-4 border-t border-cyber-blue/20 pt-8 w-full">
          <div class="border-l-2 border-cyber-blue pl-4 bg-cyber-blue/5 py-2" :style="{ borderLeftColor: 'var(--cyber-blue)' }">
            <div class="text-[10px] md:text-xs text-cyber-blue/60 mb-1 uppercase tracking-widest" :style="{ color: 'var(--cyber-blue)', opacity: 0.6 }">AVAILABILITY</div>
            <div class="text-lg md:text-xl text-white font-bold tracking-tighter uppercase">READY_FOR_LINK</div>
          </div>
          <div class="border-l-2 border-cyber-red pl-4 bg-cyber-red/5 py-2" :style="{ borderLeftColor: 'var(--cyber-red)' }">
            <div class="text-[10px] md:text-xs text-cyber-red/60 mb-1 uppercase tracking-widest" :style="{ color: 'var(--cyber-red)', opacity: 0.6 }">COORDINATES</div>
            <div class="text-lg md:text-xl text-white font-bold tracking-tighter uppercase">EU_REGION // ITA</div>
          </div>
        </div>

      </div>
    </div>

    <!-- Background Decoration -->
    <div class="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-cyber-yellow/10 to-transparent pointer-events-none"/>
    <div class="absolute -bottom-24 -left-24 w-96 h-96 bg-cyber-blue/5 rounded-full blur-[120px] pointer-events-none"/>
  </section>
</template>

<script setup lang="ts">
</script>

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

.bg-scanlines {
  background: repeating-linear-gradient(
    0deg,
    transparent,
    transparent 2px,
    rgba(0, 0, 0, 0.3) 3px
  );
}

@keyframes glitch-line {
  0% { top: 0%; }
  100% { top: 100%; }
}

.animate-glitch-line {
  animation: glitch-line 2s linear infinite;
}
</style>