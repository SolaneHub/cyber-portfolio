<script setup lang="ts">
import { onMounted, ref, computed } from 'vue';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const props = defineProps<{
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
const selectedIndex = ref<number | null>(null);

const toggleFullscreen = (index: number | null) => {
  selectedIndex.value = index;
  if (index !== null) {
    document.body.style.overflow = 'hidden';
  } else {
    document.body.style.overflow = '';
  }
};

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
        scale: (idx, target) => {
           const trueIdx = frames.indexOf(target as HTMLElement);
           const depth = i - trueIdx;
           // Decrease scale as they get deeper
           return Math.max(0.8, 1 - (depth * 0.05));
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
  <div ref="sectionRef" class="gallery-section relative w-full bg-transparent z-10">
    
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
          <div class="relative p-3 bg-white/5 backdrop-blur-sm border-2 border-white/10 shadow-[0_0_50px_rgba(0,0,0,0.8)] group/frame transition-colors duration-300 w-[90vw] max-w-lg lg:max-w-5xl clip-cyber-polaroid">
            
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
            <div 
              @click="toggleFullscreen(idx)"
              class="cyber-image-hover relative w-full aspect-video overflow-hidden bg-black border border-white/10 group-hover/frame:border-cyber-blue/50 transition-colors cursor-pointer group/image"
            >
              <img 
                :src="img" 
                class="w-full h-full object-cover grayscale opacity-80 group-hover/frame:grayscale-0 group-hover/frame:opacity-100"
              />
              
              <!-- MAXIMIZE OVERLAY (Icon) -->
              <div class="absolute inset-0 flex items-center justify-center pointer-events-none opacity-0 group-hover/image:opacity-100 transition-opacity duration-300 z-30">
                <div class="bg-black/60 backdrop-blur-md border border-cyber-blue p-2 flex items-center gap-2 transform scale-90 group-hover/image:scale-100 transition-transform duration-300">
                  <div class="w-4 h-4 border-t-2 border-l-2 border-cyber-blue"></div>
                  <span class="font-mono text-[10px] text-cyber-blue tracking-[0.2em]">VIEW_FILE</span>
                  <div class="w-4 h-4 border-b-2 border-r-2 border-cyber-blue"></div>
                </div>
              </div>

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

    <!-- FULLSCREEN MODAL -->
    <Teleport to="body">
      <Transition name="cyber-modal">
        <div 
          v-if="selectedIndex !== null" 
          class="fixed inset-0 z-[10000] bg-cyber-black/98 flex flex-col items-center justify-center px-4 lg:px-6"
          @click.self="toggleFullscreen(null)"
        >
          <!-- Background Decoration -->
          <div class="absolute inset-0 bg-scanlines opacity-10 pointer-events-none"></div>
          
          <!-- Close Button (Sleek Neon Red Style) -->
          <button 
            @click="toggleFullscreen(null)"
            class="absolute top-6 right-6 lg:top-8 lg:right-8 flex items-center gap-3 group z-50"
          >
            <div class="flex flex-col items-end">
              <span class="text-[10px] font-mono text-cyber-red tracking-[0.3em] opacity-50 group-hover:opacity-100 transition-opacity">DISCONNECT</span>
              <span class="text-[8px] font-mono text-white/20">ESC_TO_EXIT</span>
            </div>
            <div class="relative w-12 h-12 flex items-center justify-center bg-black border border-cyber-red/30 group-hover:border-cyber-red transition-all duration-300 group-hover:shadow-[0_0_15px_rgba(255,0,60,0.4)]">
              <!-- Animated background bars -->
              <div class="absolute inset-0 flex flex-col justify-between p-1 opacity-20 group-hover:opacity-40">
                <div class="w-full h-[1px] bg-cyber-red"></div>
                <div class="w-full h-[1px] bg-cyber-red"></div>
              </div>
              <!-- The X -->
              <div class="relative w-6 h-6">
                <div class="absolute top-1/2 left-0 w-full h-0.5 bg-cyber-red rotate-45 group-hover:scale-110 transition-transform"></div>
                <div class="absolute top-1/2 left-0 w-full h-0.5 bg-cyber-red -rotate-45 group-hover:scale-110 transition-transform"></div>
              </div>
            </div>
          </button>

          <!-- Main Image Container (Wider) -->
          <div class="relative w-full h-full max-w-[95vw] bg-black/40 flex items-center justify-center group/viewer border-y border-white/5">
            <!-- Dynamic Scanline frame -->
            <div class="absolute inset-0 border-x border-white/5 pointer-events-none"></div>
            
            <!-- Animated Corner Brackets -->
            <div class="absolute top-0 left-0 w-16 h-16 border-t border-l border-cyber-blue opacity-30 group-hover/viewer:opacity-100 transition-all"></div>
            <div class="absolute bottom-0 right-0 w-16 h-16 border-b border-r border-cyber-blue opacity-30 group-hover/viewer:opacity-100 transition-all"></div>

            <img 
              :src="images[selectedIndex]" 
              class="w-full h-full object-contain relative z-0"
            />
            
            <!-- Technical HUD overlay -->
            <div class="absolute bottom-4 left-6 flex items-center gap-6">
              <div class="flex flex-col">
                <span class="text-[10px] font-mono text-cyber-blue tracking-widest uppercase">Buffer_Stream</span>
                <span class="text-[8px] font-mono text-white/30">STATUS: STABLE_CONNECTION</span>
              </div>
              <div class="h-8 w-[1px] bg-white/10"></div>
              <div class="flex flex-col">
                <span class="text-[10px] font-mono text-cyber-yellow tracking-widest uppercase">{{ captions[selectedIndex] || 'UNKNOWN_DATA' }}</span>
                <span class="text-[8px] font-mono text-white/30">ID: {{ (selectedIndex + 1).toString().padStart(4, '0') }} // EVIDENCE_ARCHIVE</span>
              </div>
            </div>
          </div>
        </div>
      </Transition>
    </Teleport>
  </div>
</template>

<style scoped>
.cyber-modal-enter-active,
.cyber-modal-leave-active {
  transition: opacity 0.3s ease, transform 0.3s cubic-bezier(0.19, 1, 0.22, 1);
}

.cyber-modal-enter-from,
.cyber-modal-leave-to {
  opacity: 0;
  transform: scale(0.95);
  filter: blur(10px);
}
</style>
