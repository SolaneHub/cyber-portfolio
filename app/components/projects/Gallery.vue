<script setup lang="ts">
import { onMounted, onUnmounted, ref, nextTick } from 'vue';
import { useProjectStore } from '~/stores/projects';
import CyberSection from '~/components/cyberpunk/CyberSection.vue';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

const store = useProjectStore();

let ctx: gsap.Context;

onMounted(async () => {
  await nextTick();
  
  ctx = gsap.context(() => {
    // 1. Animation for project items
    const items = document.querySelectorAll('.project-item');
    items.forEach((item) => {
      const header = item.querySelector('.project-header') as HTMLElement;
      const infoBody = item.querySelector('.project-info-body') as HTMLElement;
      const gallerySection = item.querySelector('.gallery-section') as HTMLElement;
      const img = item.querySelector('.project-image-frame img');
      const text = item.querySelector('.project-description-text');
      
      if (!img || !text || !header || !infoBody || !gallerySection) return;

      // PIN HEADER
      ScrollTrigger.create({
        trigger: item,
        start: "top top",
        endTrigger: gallerySection,
        end: "bottom top", 
        pin: header,
        pinSpacing: false,
        anticipatePin: 1
      });

      // FADE OUT INFO BODY
      gsap.to(infoBody, {
        scrollTrigger: {
          trigger: gallerySection,
          start: "top bottom", 
          end: "top 20%",    
          scrub: true,
        },
        opacity: 0,
        y: -150, 
        pointerEvents: 'none',
        ease: "power1.inOut"
      });

      // Entry animation for infoBody
      const infoScroll = {
        trigger: infoBody,
        start: "top bottom",
        end: "top 30%",
        scrub: 1,
      };

      gsap.fromTo(text,
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          ease: "none",
          scrollTrigger: infoScroll
        }
      );

      gsap.fromTo(img, 
        { scale: 1.5, filter: 'grayscale(100%)' },
        {
          scale: 1.0,
          filter: 'grayscale(0%)',
          ease: "none",
          scrollTrigger: infoScroll
        }
      );

      // 2. Animation for Digital Gallery Frames (Stacking in center)
      const frames = Array.from(gallerySection.querySelectorAll('.gallery-frame'));
      if (frames.length === 0) return;

      // Timeline con Pinning
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: gallerySection,
          start: "top 5%", 
          end: "+=1200", // Distanza ridotta per renderlo più veloce
          scrub: true,   // Scrub diretto (0.5 o true) per massima reattività
          pin: true,
          anticipatePin: 1
        }
      });

      // Reset iniziale
      gsap.set(frames, { autoAlpha: 0, y: 600, scale: 0.8 });

      frames.forEach((frame, i) => {
        tl.fromTo(frame, 
          { 
            autoAlpha: 0, 
            y: 600, 
            scale: 0.8,
            rotation: i % 2 === 0 ? 15 : -15 
          },
          {
            autoAlpha: 1,
            y: 0,
            scale: 1,
            rotation: (i % 2 === 0 ? 2 : -2) + (Math.random() * 2 - 1),
            duration: 1,
            ease: "none", // Segue lo scroll linearmente senza blocchi
            immediateRender: false
          }, i * 0.8); // Più veloci ad apparire una dopo l'altra
      });
      
      tl.to({}, { duration: 0.5 });
    });
  });
});

onUnmounted(() => {
  if (ctx) ctx.revert();
});
</script>

<template>
  <CyberSection>
    <div class="relative z-10 flex flex-col">
      <div 
        v-for="(project, id) in store.details" 
        :key="id"
        class="project-item group relative border-b border-white/5 last:border-b-0 flex flex-col"
      >
        <!-- Project Header -->
        <div class="project-header relative z-[100] w-full bg-cyber-black pt-20 lg:pt-32 pb-10">
          <div class="absolute left-0 top-12 flex items-center gap-4 z-30">
            <span class="text-[10px] font-mono text-white/30 tracking-widest uppercase">Project_</span>
            <span class="text-xl font-cyber text-cyber-yellow">01</span>
          </div>

          <div class="relative z-20 w-full">
            <h3 class="text-4xl lg:text-7xl font-cyber mb-4 transition-colors duration-500 uppercase tracking-tighter">
              {{ project.name }}
            </h3>
            <div class="flex items-center gap-6 font-mono text-sm lg:text-base tracking-widest text-white/50">
              <span>{{ project.year }}</span>
              <span class="w-12 h-px bg-white/20"></span>
              <span class="uppercase">{{ project.role }}</span>
            </div>
          </div>
        </div>

        <!-- Part 1: Info Body -->
        <div class="project-info-body relative z-10 w-full flex flex-col gap-8 py-20">
          <div 
            class="flex flex-col lg:flex-row gap-4 lg:gap-8 items-start w-full"
            :class="id === 'PokeMMO Compendium' ? 'justify-between' : 'justify-start'"
          >
            <div class="relative z-20 w-full lg:w-1/3 shrink-0">
              <p class="project-description-text text-white/40 font-mono text-base lg:text-xl leading-relaxed">
                {{ project.description }}
              </p>
            </div>

            <div 
              class="w-full z-[40]"
              :class="id === 'PokeMMO Compendium' ? 'lg:w-[55%]' : 'lg:w-[45%]'"
            >
              <div class="project-image-frame relative aspect-[16/9] overflow-hidden bg-white/5 border border-white/10 shadow-2xl group/img cursor-pointer">
                <img 
                  :src="project.image" 
                  :alt="project.name"
                  class="w-full h-full object-cover grayscale group-hover/img:grayscale-0"
                />
                <div class="absolute inset-0 pointer-events-none opacity-0 group-hover/img:opacity-100 transition-opacity duration-300 overflow-hidden">
                  <div class="absolute inset-0 bg-cyber-yellow/10 mix-blend-color-dodge"></div>
                  <div class="absolute inset-0 bg-scanlines opacity-30"></div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Part 2: Gallery Section -->
        <div v-if="project.gallery" class="gallery-section relative z-[60] w-full bg-cyber-black py-64 lg:py-96 min-h-screen">
          <div class="gallery-container w-full flex justify-center pb-20 mt-0">
            <div class="relative w-full max-w-4xl h-[400px] lg:h-[600px] flex justify-center items-center">
              <div 
                v-for="(img, idx) in project.gallery" 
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
      </div>
    </div>
  </CyberSection>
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