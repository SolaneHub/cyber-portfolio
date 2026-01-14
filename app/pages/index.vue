<script setup>
// Qui metteremo le animazioni specifiche della home
</script>

<template>
  <div class="w-full">
    <section class="h-screen flex flex-col justify-center items-center px-4 relative overflow-hidden">
      
      <!-- Physics Background -->
      <div class="absolute inset-0 z-0">
        <PhysicsInteractivePhysicsScene />
      </div>

      <div class="relative z-10 flex flex-col items-center">
        <h1 class="text-[12vw] leading-none font-bold uppercase text-transparent stroke-text opacity-0 animate-intro">
          Creative
        </h1>
        <h1 class="text-[12vw] leading-none font-bold uppercase text-white opacity-0 animate-intro" style="animation-delay: 0.1s">
          Developer
        </h1>
        
        <p class="mt-8 text-xl text-gray-400 max-w-md text-center opacity-0 animate-intro" style="animation-delay: 0.3s">
          Crafting digital experiences with code & motion.
        </p>
      </div>

    </section>

    <section class="h-screen bg-neutral-900 flex items-center justify-center">
      <h2 class="text-4xl font-bold text-gray-500">
        Scrolla per sentire la fluidità
      </h2>
    </section>
  </div>
</template>

<style scoped>
/* Un piccolo trucco CSS per il testo col bordo (stroke) */
.stroke-text {
  -webkit-text-stroke: 2px rgba(255, 255, 255, 0.5);
}

/* Animazione CSS semplice per l'entrata (giusto per vedere qualcosa subito) */
@keyframes fadeInUp {
  from { opacity: 0; transform: translateY(40px); }
  to { opacity: 1; transform: translateY(0); }
}

.animate-intro {
  animation: fadeInUp 1s cubic-bezier(0.16, 1, 0.3, 1) forwards;
}
</style>