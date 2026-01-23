<script setup lang="ts">
import CyberSection from '~/components/cyberpunk/CyberSection.vue'
import CyberReveal from '~/components/cyberpunk/CyberReveal.vue'

const linkedinUrl = 'https://www.linkedin.com/'
</script>

<template>
  <CyberSection
    :id="'contact'"
    custom-class="flex flex-col items-center justify-center py-32 min-h-[80vh]"
  >
    <!-- Decorative background elements -->
    <div class="pointer-events-none absolute left-0 top-0 size-full opacity-20">
      <div class="absolute left-10 top-10 select-none text-[15vw] font-black uppercase tracking-tighter text-white/5">
        ESTABLISH
      </div>
      <div class="absolute bottom-10 right-10 select-none text-right text-[15vw] font-black uppercase tracking-tighter text-white/5">
        CONNECTION
      </div>
    </div>

    <div class="relative z-10 max-w-5xl px-6 text-center">
      <!-- Title -->
      <h2 class="mb-10 font-cyber text-5xl font-black uppercase tracking-tighter text-white md:text-7xl lg:text-8xl">
        <CyberReveal
          animation="glitch"
          :duration="1.2"
        >
          ESTABLISH <span class="text-cyber-blue text-glow-blue">LINK</span>
        </CyberReveal>
      </h2>

      <!-- Description -->
      <p class="mx-auto mb-16 max-w-2xl font-mono text-sm uppercase leading-relaxed tracking-wider text-white/40 md:text-lg lg:text-xl">
        <CyberReveal
          animation="typewriter"
          tag="span"
          :duration="1.5"
          :delay="0.5"
        >
          System is ready for external communication. Reach out via the secure channel below to initiate collaboration or exchange data.
        </CyberReveal>
      </p>

      <!-- LinkedIn Button -->
      <div class="mb-24 flex justify-center">
        <a
          :href="linkedinUrl"
          target="_blank"
          class="border-cyber-blue/20 group relative inline-flex items-center gap-6 border bg-black/40 px-16 py-8 backdrop-blur-sm transition-all duration-300 hover:border-cyber-blue hover:shadow-[0_0_30px_rgba(0,240,255,0.2)]"
        >
          <!-- Animated Fill (Fixed behind content) -->
          <div class="bg-cyber-blue/10 pointer-events-none absolute inset-0 translate-y-full transition-transform duration-300 group-hover:translate-y-0" />

          <!-- Icon (Disable pointer events) -->
          <svg
            class="pointer-events-none size-8 fill-cyber-blue transition-transform duration-500 group-hover:rotate-[360deg] group-hover:scale-110"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
          </svg>

          <span class="pointer-events-none font-cyber text-2xl uppercase tracking-[0.3em] text-white transition-all duration-300 group-hover:text-glow-blue md:text-3xl">
            LinkedIn
          </span>

          <!-- Corner Accents (Disable pointer events) -->
          <div class="pointer-events-none absolute -left-px -top-px size-4 scale-0 border-l-2 border-t-2 border-cyber-blue transition-transform duration-300 group-hover:scale-100" />
          <div class="pointer-events-none absolute -bottom-px -right-px size-4 scale-0 border-b-2 border-r-2 border-cyber-blue transition-transform duration-300 group-hover:scale-100" />

          <!-- Scanline overlay (Disable pointer events) -->
          <div class="bg-scanlines pointer-events-none absolute inset-0 opacity-5" />
        </a>
      </div>
      <!-- Technical HUD Footer -->
      <div class="flex flex-col items-center gap-3">
        <div class="flex w-full max-w-lg items-center gap-4">
          <div class="to-cyber-blue/40 h-px flex-1 bg-gradient-to-r from-transparent" />
          <span class="whitespace-nowrap font-mono text-[10px] uppercase tracking-[0.4em] text-white/60">SECURE_COMMS_ACTIVE</span>
          <div class="to-cyber-blue/40 h-px flex-1 bg-gradient-to-l from-transparent" />
        </div>
        <div class="flex gap-8">
          <div class="text-cyber-blue/40 font-mono text-[8px] uppercase tracking-widest">
            SIGNAL: <span class="text-cyber-green">STABLE</span>
          </div>
          <div class="text-cyber-blue/40 font-mono text-[8px] uppercase tracking-widest">
            ENCRYPTION: <span class="text-white/60">AES_256_BIT</span>
          </div>
        </div>
      </div>
    </div>
  </CyberSection>
</template>

<style scoped>
.text-glow-blue {
  text-shadow: 0 0 15px rgb(0 240 255 / 60%);
}
</style>
