<template>
  <section ref="container" class="relative w-full min-h-screen bg-cyber-black text-white overflow-hidden flex items-center" :style="{ backgroundColor: 'var(--cyber-black)' }">
      
    <!-- Content Wrapper -->
    <div class="w-full flex flex-col">
      
      <!-- Text Content -->
      <div class="w-full flex flex-col justify-center relative z-20 px-8 pl-20 lg:pl-48 py-20 lg:py-32 lg:px-24 bg-cyber-black/95 backdrop-blur-sm font-cyber">
        <div class="absolute inset-0 bg-gradient-to-b from-transparent to-cyber-blue/5 pointer-events-none"/>
        <div class="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-cyber-yellow/10 to-transparent pointer-events-none"/>

        <!-- 2. Main Title (Header) -->
        <div ref="titleContainer" class="w-max origin-left z-[100]">
          <h3 class="text-5xl md:text-7xl lg:text-9xl font-black leading-[0.9] uppercase tracking-tighter mb-8 text-white cursor-default flex items-center gap-4 md:gap-8 whitespace-nowrap">
            <CyberReveal animation="typewriter" :duration="0.8" tag="span" :auto-trigger="false" class="hover:text-cyber-blue transition-colors duration-300">
              Human soul,
            </CyberReveal>
            <CyberReveal 
              animation="typewriter" 
              :duration="1" 
              tag="span" 
              :auto-trigger="false"
              class="text-transparent stroke-cyber text-glow-blue" 
              :style="{ color: 'transparent' }"
            >
              Digital native.
            </CyberReveal>
          </h3>
        </div>

        <!-- 3. Bio -->
        <div class="reveal-group max-w-2xl">
          <div class="font-mono text-gray-400 text-lg md:text-xl lg:text-2xl leading-relaxed space-y-8">
            <p>
              <span class="text-cyber-blue opacity-80 mr-2">> EXEC:</span> 
              <CyberReveal animation="typewriter" :duration="0.5" :auto-trigger="false" tag="span" class="text-white opacity-90">LOAD_BIO_MODULE --VERBOSE</CyberReveal>
            </p>
            <p>
              <CyberReveal animation="typewriter" :duration="0.5" :auto-trigger="false" tag="span">I am </CyberReveal>
              <span class="text-cyber-blue font-bold shadow-cyan" :style="{ color: 'var(--cyber-blue)' }">
                <CyberReveal animation="typewriter" :duration="0.5" :auto-trigger="false" tag="span">Veronica</CyberReveal>
              </span>
              <CyberReveal animation="typewriter" :duration="1.5" :auto-trigger="false" tag="span">. A high-frequency developer specialized in bridging the gap between raw machine logic and visceral human experience.</CyberReveal>
            </p>
            <p class="text-base md:text-lg opacity-70">
              <CyberReveal animation="typewriter" :duration="1.5" :auto-trigger="false" tag="span">
                Passionate about pushing the boundaries of web technologies, creating immersive digital environments that resonate with the cyberpunk aesthetic and modern performance standards.
              </CyberReveal>
            </p>
          </div>
        </div>
        
        <!-- 4. Stats -->
        <div class="reveal-group w-full max-w-2xl mt-16">
          <div class="grid grid-cols-2 gap-12 border-t border-cyber-blue/20 pt-12">
            <div>
              <div class="text-[10px] text-cyber-blue/60 mb-3 uppercase tracking-widest font-black">
                <CyberReveal animation="typewriter" :duration="0.4" :auto-trigger="false">SYSTEM_STATUS</CyberReveal>
              </div>
              <div class="text-2xl md:text-3xl text-white font-bold tracking-tighter uppercase flex items-center gap-3">
                <span class="w-3 h-3 rounded-full bg-green-500 animate-pulse shadow-[0_0_10px_#22C55E]"/> 
                <CyberReveal animation="typewriter" :duration="0.4" :auto-trigger="false">ONLINE</CyberReveal>
              </div>
            </div>
            <div>
              <div class="text-[10px] text-cyber-red/60 mb-3 uppercase tracking-widest font-black">
                <CyberReveal animation="typewriter" :duration="0.4" :auto-trigger="false">LOCAL_NODE</CyberReveal>
              </div>
              <div class="text-2xl md:text-3xl text-white font-bold tracking-tighter uppercase">
                <CyberReveal animation="typewriter" :duration="0.4" :auto-trigger="false">EU_REGION // ITA</CyberReveal>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>

    <!-- Decorative background elements -->
    <div class="absolute top-0 left-0 w-full h-full pointer-events-none opacity-20">
      <div class="absolute top-1/4 -right-20 text-[20vw] font-black text-white/5 select-none uppercase tracking-tighter rotate-90">VERONICA</div>
      <div class="absolute bottom-1/4 -left-20 text-[20vw] font-black text-white/5 select-none uppercase tracking-tighter -rotate-90">DEVELOPER</div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue';
import CyberReveal from '~/components/cyberpunk/CyberReveal.vue';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const container = ref<HTMLElement | null>(null);
const titleContainer = ref<HTMLElement | null>(null);
let ctx: gsap.Context;

onMounted(() => {
  if (!container.value || !titleContainer.value) return;
  
  ctx = gsap.context(() => {
    // Animate title scaling and moving to header position on scroll
    gsap.to(titleContainer.value, {
      position: 'fixed',
      top: '40px',
      left: '80px',
      scale: 0.25,
      opacity: 1,
      zIndex: 200,
      duration: 1,
      ease: "power2.inOut",
      scrollTrigger: {
        trigger: document.body,
        start: "top top",
        end: "+=600",
        scrub: true,
        // On scroll back to top, restore initial state if needed
        // but since we use scrub: true, it handles it
      }
    });

    // Special handling for mobile/tablet responsive scale/position if needed
    // can be added with ScrollTrigger.matchMedia
  }, container.value);
});

onUnmounted(() => {
  if (ctx) ctx.revert();
});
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

.text-glow-blue {
  text-shadow: 0 0 20px rgba(0, 240, 255, 0.3);
}

/* Ensure fixed header doesn't jitter */
div[style*="position: fixed"] {
  will-change: transform, top, left, scale;
}
</style>