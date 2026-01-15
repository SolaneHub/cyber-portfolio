<template>
  <section class="relative w-full bg-neutral-900 text-white py-16 md:py-32 px-4 md:px-16 overflow-hidden">
    
    <div class="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 items-center">
      
      <!-- Left Column: Image / Avatar Placeholder -->
      <div class="relative group">
        <!-- Frame Decoration -->
        <div class="absolute -inset-4 border border-[#FCEE0A]/30 opacity-50 rounded-sm pointer-events-none"></div>
        <div class="absolute -inset-4 border-l-2 border-t-2 border-[#FCEE0A] w-8 h-8 pointer-events-none"></div>
        <div class="absolute -bottom-4 -right-4 border-r-2 border-b-2 border-[#FCEE0A] w-8 h-8 pointer-events-none"></div>

        <!-- Glitch Image Container -->
        <div class="relative w-full aspect-[4/5] bg-gray-800 overflow-hidden grayscale group-hover:grayscale-0 transition-all duration-500">
           <!-- Placeholder Gradient - Replace with your photo -->
           <div class="absolute inset-0 bg-gradient-to-br from-gray-700 to-black"></div>
           
           <!-- Glitch Overlay elements -->
           <div class="absolute inset-0 bg-scanlines opacity-20 pointer-events-none"></div>
           <div class="absolute top-1/2 left-0 w-full h-[2px] bg-cyan-500/50 blur-[1px]"></div>
           
           <div class="absolute inset-0 flex items-center justify-center font-mono text-xs text-gray-500">
             [ INSERT_OPERATOR_IMG ]
           </div>
        </div>
      </div>

      <!-- Right Column: Text Content -->
      <div class="flex flex-col gap-8 relative z-10">
        
        <!-- Header -->
        <div class="flex items-center gap-4">
          <div class="w-2 h-2 bg-[#FCEE0A]"></div>
          <h2 class="font-mono text-sm tracking-[0.2em] text-[#FCEE0A] uppercase">
            Identify // Veronica
          </h2>
        </div>

        <!-- Main Title -->
        <h3 class="text-4xl md:text-6xl font-bold leading-tight">
          Human soul,<br>
          <span class="text-transparent stroke-text">Digital native.</span>
        </h3>

        <!-- Bio Text (Placeholder for you to fill) -->
        <div class="text-gray-400 text-base md:text-lg leading-relaxed max-w-xl space-y-6">
          <p>
            Hello world. I'm Veronica, a developer bridging the gap between raw code and human emotion. 
            I don't just write functions; I craft experiences.
          </p>
          <p>
            My journey began with a curiosity for how things work, evolving into a passion for building digital worlds.
            Whether it's optimizing a backend database or fine-tuning a micro-interaction, I bring a detail-oriented, 
            creative approach to every line of code.
          </p>
        </div>

        <!-- Stats / Tech Bits -->
        <div class="grid grid-cols-2 gap-8 mt-4 border-t border-white/10 pt-8">
          <div>
            <div class="font-mono text-xs text-gray-500 mb-1">CURRENT STATUS</div>
            <div class="text-xl text-cyan-400">Available for Hire</div>
          </div>
          <div>
            <div class="font-mono text-xs text-gray-500 mb-1">LOCATION</div>
            <div class="text-xl text-white">Italy based</div>
          </div>
        </div>

      </div>
    </div>

    <!-- Background Decoration -->
    <div class="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-[#FCEE0A]/5 to-transparent pointer-events-none"></div>
  </section>
</template>

<script setup lang="ts">
// Logic for scroll animations can be added here later
</script>

<style scoped>
.stroke-text {
  -webkit-text-stroke: 1px white;
}
.bg-scanlines {
  background: repeating-linear-gradient(
    0deg,
    transparent,
    transparent 2px,
    #000 3px
  );
}
</style>
