<script setup lang="ts">
import CyberSection from '~/components/cyberpunk/CyberSection.vue'
import CyberReveal from '~/components/cyberpunk/CyberReveal.vue'

const linkedinUrl = 'https://www.linkedin.com/in/simonelostimolo/'
</script>

<template>
  <CyberSection
    :id="'contact'"
    custom-class="flex flex-col items-center justify-center py-32 min-h-[80vh]"
  >
    <!-- Decorative background elements -->
    <div class="absolute top-0 left-0 w-full h-full pointer-events-none opacity-20">
      <div class="absolute top-10 left-10 text-[15vw] font-black text-white/5 select-none uppercase tracking-tighter">
        ESTABLISH
      </div>
      <div class="absolute bottom-10 right-10 text-[15vw] font-black text-white/5 select-none uppercase tracking-tighter text-right">
        CONNECTION
      </div>
    </div>

    <div class="relative z-10 text-center max-w-5xl px-6">
      <!-- Title -->
      <h2 class="text-5xl md:text-7xl lg:text-8xl font-black font-cyber text-white uppercase tracking-tighter mb-10">
        <CyberReveal
          animation="glitch"
          :duration="1.2"
        >
          ESTABLISH <span class="text-cyber-blue text-glow-blue">LINK</span>
        </CyberReveal>
      </h2>

      <!-- Description -->
      <p class="font-mono text-white/40 text-sm md:text-lg lg:text-xl mb-16 max-w-2xl mx-auto leading-relaxed uppercase tracking-wider">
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
            <div class="flex justify-center mb-24">
              <a
                :href="linkedinUrl"
                target="_blank"
                class="group relative inline-flex items-center gap-6 px-16 py-8 bg-black/40 backdrop-blur-sm border border-cyber-blue/20 transition-all duration-300 hover:border-cyber-blue hover:shadow-[0_0_30px_rgba(0,240,255,0.2)]"
              >
                <!-- Animated Fill (Fixed behind content) -->
                <div class="absolute inset-0 bg-cyber-blue/10 translate-y-full group-hover:translate-y-0 transition-transform duration-300 pointer-events-none" />
                
                <!-- Icon (Disable pointer events) -->
                <svg
                  class="w-8 h-8 fill-cyber-blue transition-transform duration-500 group-hover:scale-110 group-hover:rotate-[360deg] pointer-events-none"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                </svg>
                
                <span class="font-cyber text-2xl md:text-3xl tracking-[0.3em] text-white group-hover:text-glow-blue transition-all duration-300 uppercase pointer-events-none">
                  LinkedIn
                </span>
      
                <!-- Corner Accents (Disable pointer events) -->
                <div class="absolute -top-[1px] -left-[1px] w-4 h-4 border-t-2 border-l-2 border-cyber-blue scale-0 group-hover:scale-100 transition-transform duration-300 pointer-events-none" />
                <div class="absolute -bottom-[1px] -right-[1px] w-4 h-4 border-b-2 border-r-2 border-cyber-blue scale-0 group-hover:scale-100 transition-transform duration-300 pointer-events-none" />
                
                <!-- Scanline overlay (Disable pointer events) -->
                <div class="absolute inset-0 bg-scanlines opacity-[0.05] pointer-events-none" />
              </a>
            </div>
      <!-- Technical HUD Footer -->
      <div class="flex flex-col items-center gap-3">
        <div class="flex items-center w-full max-w-lg gap-4">
          <div class="h-[1px] flex-1 bg-gradient-to-r from-transparent to-cyber-blue/40" />
          <span class="font-mono text-[10px] text-white/60 uppercase tracking-[0.4em] whitespace-nowrap">SECURE_COMMS_ACTIVE</span>
          <div class="h-[1px] flex-1 bg-gradient-to-l from-transparent to-cyber-blue/40" />
        </div>
        <div class="flex gap-8">
          <div class="text-[8px] font-mono text-cyber-blue/40 uppercase tracking-widest">
            SIGNAL: <span class="text-cyber-green">STABLE</span>
          </div>
          <div class="text-[8px] font-mono text-cyber-blue/40 uppercase tracking-widest">
            ENCRYPTION: <span class="text-white/60">AES_256_BIT</span>
          </div>
        </div>
      </div>
    </div>
  </CyberSection>
</template>

<style scoped>
.text-glow-blue {
  text-shadow: 0 0 15px rgba(0, 240, 255, 0.6);
}
</style>
