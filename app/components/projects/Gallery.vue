<script setup lang="ts">
import { onMounted, onUnmounted, ref, nextTick } from 'vue';
import CyberReveal from '~/components/cyberpunk/CyberReveal.vue';
import { useProjectStore } from '~/stores/projects';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

const store = useProjectStore();
const projectHeaders = ref<HTMLElement[]>([]);

let ctx: gsap.Context;

onMounted(async () => {
  await nextTick();
  
  ctx = gsap.context(() => {
    projectHeaders.value.forEach((header) => {
      
      gsap.to(header, {
        scale: 0.7,
        opacity: 0.8,
        transformOrigin: "left top",
        ease: "power1.inOut",
        scrollTrigger: {
          trigger: header,
          pinnedContainer: ".scanner-wrapper", // WAIT for parent pin to finish!
          start: "top 20%",
          end: "+=600",
          pin: true,
          pinSpacing: false,
          scrub: true,
        }
      });
    });
  });
});

onUnmounted(() => {
  if (ctx) ctx.revert();
});
</script>

<template>
  <div class="w-full bg-cyber-black relative overflow-hidden pt-32 lg:pt-48">
    <!-- Static Noise Overlay -->
    <div class="absolute inset-0 pointer-events-none z-0 opacity-[0.02] static-noise"/>

    <!-- Projects List -->
    <div class="relative z-10 flex flex-col">
      <div v-for="(project, name) in store.details" :key="name" class="flex flex-col">
        
        <!-- Project Header Card -->
        <div 
          class="project-item group relative border-b border-white/5 py-12 md:py-24 pr-8 pl-20 lg:pl-48 lg:pr-16 overflow-hidden"
        >
          <!-- Background Decor -->
          <div class="absolute inset-0 flex items-center justify-start opacity-0 group-hover:opacity-5 pointer-events-none transition-opacity duration-700">
             <span class="text-[15vw] font-black uppercase tracking-tighter text-white ml-10">{{ project.name }}</span>
          </div>

          <div class="relative z-10 flex flex-col md:flex-row md:items-end justify-between gap-8 w-full">
            
            <!-- Header Wrapper (GSAP Pinned) -->
            <div 
              ref="projectHeaders"
              class="space-y-6 z-20 origin-top-left relative"
            >
              <div class="flex items-center gap-4">
                <span class="font-mono text-cyber-blue text-sm opacity-60">
                  <CyberReveal animation="typewriter" :duration="0.5">[{{ project.year }}]</CyberReveal>
                </span>
                <div class="h-px w-12 bg-cyber-blue/20" />
                <span class="text-xs font-mono text-gray-500 uppercase tracking-widest">
                   <CyberReveal animation="typewriter" :duration="0.6">{{ project.role }}</CyberReveal>
                </span>
              </div>
              
              <h3 
                class="text-5xl md:text-7xl lg:text-9xl font-black uppercase tracking-tighter text-white group-hover:text-cyber-yellow transition-colors duration-300 leading-none"
              >
                <CyberReveal animation="typewriter" :duration="0.8">
                  {{ project.name }}
                </CyberReveal>
              </h3>
            </div>

            <div class="flex items-center gap-4 text-cyber-yellow/40 group-hover:text-cyber-yellow transition-colors pb-4 md:pb-8">
              <span class="text-[10px] font-black uppercase tracking-[0.4em] opacity-0 group-hover:opacity-100 translate-x-4 group-hover:translate-x-0 transition-all duration-500">INITIALIZE_LINK</span>
              <div class="w-12 h-px bg-current scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-right" />
            </div>
          </div>

          <!-- Animated Border Bottom -->
          <div class="absolute bottom-0 left-0 w-0 h-[2px] bg-cyber-yellow transition-all duration-700 ease-out group-hover:w-full" />
        </div>
      </div>
    </div>
  </div>
</template>