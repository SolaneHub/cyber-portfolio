<script setup lang="ts">
import { onMounted, ref } from 'vue';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

defineProps<{
  images: string[];
}>();

const captions = [
  'POKÉDEX',
  'BREEDING',
  'CATCH_CALCULATOR',
  'PICKUP',
  'ELITE_FOUR'
];

const sectionRef = ref<HTMLElement | null>(null);
const wrapperRef = ref<HTMLElement | null>(null);

onMounted(() => {
  if (!sectionRef.value || !wrapperRef.value) return;

  setTimeout(() => {
    const frames = gsap.utils.toArray<HTMLElement>(sectionRef.value!.querySelectorAll('.gallery-frame'));
    const scroller = document.getElementById('main-content');

    // INITIAL STATE: Hide all frames except first (only move them down, keep opacity 1)
    frames.forEach((frame, i) => {
      if (i > 0) {
        gsap.set(frame, { yPercent: 250 }); // Start much lower
      }
    });

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: sectionRef.value, // The tall section tracks the scroll
        pin: wrapperRef.value,     // We pin the inner wrapper
        scroller: scroller || window,
        start: "top 25%",
        end: `+=${frames.length * 60}%`, // Reduced distance for faster stacking
        scrub: 0.5, // Faster response
        pinType: 'transform', // Force transform pinning for custom scrollers
        anticipatePin: 1,
        invalidateOnRefresh: true
      }
    });

    // ANIMATION
    frames.forEach((frame, i) => {
      if (i === 0) return;

      const label = `frame-${i}`;
      tl.addLabel(label);

      // 1. Incoming Frame: Enters to CENTER (with more random rotation)
      tl.to(frame, {
        yPercent: 0,
        // opacity: 1, // Removed opacity transition
        xPercent: 0, 
        rotation: -6 + Math.random() * 12, // Increased rotation range (-6 to +6)
        ease: "power2.out",
        duration: 0.6
      }, label);


      // 2. Underlying Frames: Scatter behind
      const underlying = frames.slice(0, i);
      
      tl.to(underlying, {
        xPercent: (idx, target) => {
           const trueIdx = frames.indexOf(target as HTMLElement);
           const depth = i - trueIdx;
           // Scatter left with some random variation based on index parity
           return -4 * depth + (trueIdx % 2 === 0 ? -2 : 2); 
        },
        yPercent: (idx, target) => {
           const trueIdx = frames.indexOf(target as HTMLElement);
           // Slight vertical scatter
           return (trueIdx % 3 - 1) * 3; 
        },
        rotation: (idx, target) => {
           const trueIdx = frames.indexOf(target as HTMLElement);
           // Add extra rotation to underlying cards
           return (trueIdx % 2 === 0 ? -3 : 3) * (i - trueIdx);
        },
        duration: 0.6,
        ease: "power2.out",
        overwrite: 'auto'
      }, label);
    });

    ScrollTrigger.refresh();
  }, 200); // Increased timeout slightly for safety
});
</script>

<template>
  <!-- TRACK: Defines the scroll area -->
  <div ref="sectionRef" class="gallery-section relative w-full bg-cyber-black">
    
    <!-- PINNED WRAPPER: Stays fixed on screen -->
    <div ref="wrapperRef" class="gallery-wrapper w-full h-screen flex flex-col items-center justify-start pt-16 lg:pt-24 overflow-hidden">
      
      <!-- Photos Container (Moved up with margin-bottom) -->
      <div class="relative w-full max-w-4xl h-[400px] lg:h-[600px] flex justify-center items-center mb-20 lg:mb-32">
        <div 
          v-for="(img, idx) in images" 
          :key="idx"
          class="gallery-frame absolute w-full flex justify-center will-change-transform"
          :style="{ zIndex: idx + 10 }"
        >
          <!-- Frame Design -->
          <div class="relative p-3 bg-cyber-gray border-2 border-white/5 shadow-[0_0_50px_rgba(0,0,0,0.8)] group/frame transition-colors duration-300 w-[90vw] max-w-lg lg:max-w-5xl clip-cyber-polaroid">
            
            <!-- Tech Header -->
            <div class="absolute top-0 left-0 w-full h-1 bg-cyber-yellow/50"></div>
            <div class="w-full flex justify-between items-center mb-2 px-1">
               <span class="text-[8px] font-mono text-white/40 tracking-widest">IMG_0{{ idx + 1 }}</span>
               <div class="flex gap-1">
                 <div class="w-1 h-1 bg-cyber-red animate-pulse"></div>
                 <div class="w-1 h-1 bg-cyber-blue"></div>
               </div>
            </div>
            
            <!-- Photo Area -->
            <div class="cyber-image-hover relative w-full aspect-video overflow-hidden bg-black border border-white/10 group-hover/frame:border-cyber-blue/50 transition-colors">
              <img 
                :src="img" 
                class="w-full h-full object-cover grayscale opacity-80 group-hover/frame:grayscale-0 group-hover/frame:opacity-100"
              />
              <!-- Scanline Overlay -->
              <div class="absolute inset-0 bg-scanlines opacity-10 pointer-events-none"></div>
              <!-- Corner Markers -->
              <div class="absolute top-2 left-2 w-2 h-2 border-t border-l border-white/50"></div>
              <div class="absolute bottom-2 right-2 w-2 h-2 border-b border-r border-white/50"></div>
            </div>

            <!-- Polaroid Caption Area -->
            <div class="mt-3 px-1 pb-2">
              <div class="flex justify-between items-end border-b border-white/10 pb-1 mb-1">
                <span class="text-xs font-cyber text-white tracking-wide">{{ captions[idx] || `EVIDENCE_#${9400 + idx}` }}</span>
                <span class="text-[8px] font-mono text-cyber-blue">NIGHT_CITY_DB</span>
              </div>
              <p class="text-[8px] font-mono text-white/50 leading-tight">
                LOC: 34.0522° N, 118.2437° W // SECTOR 4<br>
                SUB: CLASSIFIED // NETWATCH ARCHIVE
              </p>
            </div>

            <!-- Decorative Elements -->
            <div class="absolute -bottom-1 -right-1 w-4 h-4 bg-cyber-yellow clip-corner-br"></div>
          </div>
        </div>
      </div>

    </div>
  </div>
</template>

<style scoped>
.clip-cyber-polaroid {
  clip-path: polygon(
    0 0, 
    100% 0, 
    100% calc(100% - 15px), 
    calc(100% - 15px) 100%, 
    0 100%
  );
}

.clip-corner-br {
  clip-path: polygon(100% 0, 0 100%, 100% 100%);
}
</style>
