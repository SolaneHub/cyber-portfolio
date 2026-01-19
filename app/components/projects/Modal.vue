<template>
  <div class="relative w-full bg-cyber-black font-cyber">
    <!-- Section Noise Decor -->
    <div class="absolute inset-0 pointer-events-none z-0 opacity-[0.03] noise-bg"/>
    
    <div ref="contentContainer" class="relative z-10">
      
      <!-- Phase 1 -->
      <section class="section-block min-h-[70vh] w-full flex flex-col justify-center px-8 pl-20 lg:pl-48 py-24 relative border-b border-cyber-blue/5">
        <div class="max-w-5xl">
          <div class="flex items-center gap-4 mb-10">
            <div class="w-2 h-2 bg-cyber-blue animate-pulse"/>
            <span class="text-[10px] font-bold uppercase tracking-[0.5em] text-cyber-blue/60">PHASE_01 // BREACH</span>
          </div>
          <p class="text-xl md:text-4xl text-gray-400 font-mono leading-tight max-w-4xl border-l-4 border-cyber-blue/20 pl-10">
            {{ fullProjectDetails?.description || 'Loading project data...' }}
          </p>
        </div>
      </section>

      <!-- Phase 2 -->
      <section class="section-block min-h-[70vh] w-full flex flex-col justify-center px-8 pl-20 lg:pl-48 py-24 relative border-b border-cyber-red/5 bg-white/[0.01]">
        <div class="max-w-5xl">
          <div class="flex items-center gap-4 mb-10">
            <div class="w-2 h-2 bg-cyber-red animate-pulse"/>
            <span class="text-[10px] font-bold uppercase tracking-[0.5em] text-cyber-red/60">PHASE_02 // LOGIC</span>
          </div>
          <h4 class="text-2xl md:text-5xl font-black text-white uppercase mb-8 tracking-tighter">DECRYPTING_APPROACH</h4>
          <p class="text-lg md:text-2xl text-gray-500 font-mono leading-relaxed max-w-3xl">
            {{ fullProjectDetails?.approach || 'Analyzing system architecture...' }}
          </p>
          
          <div class="mt-16 grid grid-cols-1 md:grid-cols-2 gap-6 max-w-2xl">
            <div class="bg-cyber-gray/10 p-6 border-l-2 border-cyber-blue">
              <span class="block text-[10px] font-bold text-cyber-blue/40 uppercase mb-2 tracking-widest">STATION_ROLE</span>
              <span class="text-white text-xl font-black uppercase">{{ project.role }}</span>
            </div>
            <div class="bg-cyber-gray/10 p-6 border-l-2 border-cyber-yellow">
              <span class="block text-[10px] font-bold text-cyber-yellow/40 uppercase mb-2 tracking-widest">SECURITY</span>
              <span class="text-white text-xl font-black uppercase tracking-widest">AES-256</span>
            </div>
          </div>
        </div>
      </section>

      <!-- Phase 3 -->
      <section class="section-block min-h-[70vh] w-full flex flex-col justify-center px-8 pl-20 lg:pl-48 py-24 relative border-b border-white/5">
        <div class="max-w-5xl">
          <div class="flex items-center gap-4 mb-10">
            <div class="w-2 h-2 bg-cyber-green animate-pulse"/>
            <span class="text-[10px] font-bold uppercase tracking-[0.5em] text-cyber-green/60">PHASE_03 // IMPACT</span>
          </div>
          <p class="text-lg md:text-3xl text-gray-400 font-mono leading-relaxed max-w-4xl italic">
            "{{ fullProjectDetails?.goals || 'Finalizing data transmission...' }}"
          </p>
        </div>
      </section>

    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted, computed } from 'vue';
import { useProjectStore } from '~/stores/projects';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

const props = defineProps<{
  project: {
    name: string;
    year: string;
    role: string;
    color: string;
  };
}>();

const store = useProjectStore();
const contentContainer = ref<HTMLElement | null>(null);

const fullProjectDetails = computed(() => store.details[props.project.name] || null);

let triggers: ScrollTrigger[] = [];

onMounted(() => {
  if (!contentContainer.value) return;

  const elements = contentContainer.value.querySelectorAll('.section-block > div');
  elements.forEach((el) => {
    const trigger = ScrollTrigger.create({
      trigger: el,
      start: "top 85%",
      onEnter: () => {
        gsap.fromTo(el, 
          { y: 50, opacity: 0 },
          { y: 0, opacity: 1, duration: 1.2, ease: "power4.out" }
        );
      }
    });
    triggers.push(trigger);
  });
});

onUnmounted(() => {
  triggers.forEach(t => t.kill());
});
</script>

<style scoped>
.noise-bg {
  background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E");
}
</style>
