<script setup lang="ts">
import { onMounted, onUnmounted, ref, computed } from 'vue';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const props = defineProps<{
  images: string[];
  websiteUrl?: string;
  githubUrl?: string;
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
let ctx: gsap.Context; // GSAP Context for cleanup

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

  // Use gsap.context for proper scoping and cleanup
  ctx = gsap.context(() => {
    // Wait for DOM layout stability
    setTimeout(() => {
        // SCOPED SELECTION FIX: Only select frames inside this component instance
        const frames = gsap.utils.toArray<HTMLElement>(sectionRef.value!.querySelectorAll('.gallery-frame'));
        const photosContainer = sectionRef.value!.querySelector('.photos-container');
        const linksContainer = sectionRef.value!.querySelector('.links-container');
        const scroller = document.getElementById('main-content');

        // INITIAL STATE
        frames.forEach((frame, i) => {
          if (i > 0) {
            gsap.set(frame, { yPercent: 250 });
          }
        });
        
        if (linksContainer) {
          gsap.set(linksContainer, { opacity: 0, y: 100 });
        }
        if (photosContainer) {
          gsap.set(photosContainer, { opacity: 0, scale: 0.9 });
        }

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: sectionRef.value,
            pin: wrapperRef.value,
            scroller: scroller || window,
            start: "top 25%",
            end: `+=${(frames.length + 0.8) * 40}%`, // Increased from 0.3 to 0.8 for more scroll space at the end
            scrub: 0.5,
            pinType: 'transform',
            anticipatePin: 1,
            invalidateOnRefresh: true,
            fastScrollEnd: true, // Re-added for responsiveness
            preventOverlaps: true 
          }
        });

        // 0. INITIAL FADE IN
        if (photosContainer) {
          tl.to(photosContainer, {
            opacity: 1,
            scale: 1,
            duration: 0.4,
            ease: "power2.out"
          });
        }

        // 1. STACKING ANIMATION
        frames.forEach((frame, i) => {
          if (i === 0) return;

          const label = `frame-${i}`;
          tl.addLabel(label, "-=0.2"); 

          tl.to(frame, {
            yPercent: 0,
            xPercent: 0, 
            rotation: -6 + Math.random() * 12,
            ease: "power1.out",
            duration: 0.6
          }, label);

          const underlying = frames.slice(0, i);
          tl.to(underlying, {
            xPercent: (idx, target) => {
               const trueIdx = frames.indexOf(target as HTMLElement);
               const depth = i - trueIdx;
               // Cap the scatter to avoid moving too far left (-16% max)
               return Math.max(-16, -4 * depth + (trueIdx % 2 === 0 ? -2 : 2)); 
            },
            yPercent: (idx, target) => {
               const trueIdx = frames.indexOf(target as HTMLElement);
               return (trueIdx % 3 - 1) * 3; 
            },
            rotation: (idx, target) => {
               const trueIdx = frames.indexOf(target as HTMLElement);
               return (trueIdx % 2 === 0 ? -3 : 3) * (i - trueIdx);
            },
            scale: (idx, target) => {
               const trueIdx = frames.indexOf(target as HTMLElement);
               const depth = i - trueIdx;
               return Math.max(0.8, 1 - (depth * 0.05));
            },
            duration: 0.35,
            ease: "power1.out"
          }, `${label}+=0.2`);
        });

        // 2. EXIT ANIMATION: SNAP to links
        if (photosContainer && linksContainer) {
          tl.to(photosContainer, {
            y: -150,
            opacity: 0,
            filter: 'blur(20px)',
            duration: 0.2, 
            ease: "power2.in"
          }, "+=0.01");

          tl.to(linksContainer, {
            opacity: 1,
            y: -200, 
            duration: 0.2,
            ease: "power2.out"
          }, "-=0.1");
        }
        
        ScrollTrigger.refresh();
    }, 200);
  }, sectionRef.value); // Scope to sectionRef
});

onUnmounted(() => {
  ctx?.revert(); // Cleanup GSAP animations
});
</script>

<template>
  <!-- TRACK: Defines the scroll area -->
  <div ref="sectionRef" class="gallery-section relative w-full bg-transparent z-10 pb-40 lg:pb-64">
    
    <!-- PINNED WRAPPER: Stays fixed on screen -->
    <div ref="wrapperRef" class="gallery-wrapper w-full h-screen flex flex-col items-center justify-start pt-16 lg:pt-24 overflow-hidden">
      
      <!-- Photos Container (Moved up with margin-bottom) -->
      <div class="photos-container relative w-full max-w-4xl h-[400px] lg:h-[600px] flex justify-center items-center mb-20 lg:mb-32">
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

      <!-- PROJECT LINKS -->
      <div class="links-container relative w-full max-w-lg lg:max-w-xl flex flex-col sm:flex-row gap-6 px-6 z-20">
        <!-- VISIT SITE BUTTON -->
        <a 
          v-if="websiteUrl"
          :href="websiteUrl" 
          target="_blank"
          class="flex-1 group/btn relative py-4 px-8 bg-black border-l-4 border-cyber-yellow overflow-hidden transition-all duration-300 hover:shadow-[0_0_20px_rgba(242,255,0,0.3)] clip-path-cyber"
        >
          <!-- Background Glitch Effect -->
          <div class="absolute inset-0 bg-cyber-yellow opacity-0 group-hover/btn:opacity-100 translate-x-[-100%] group-hover/btn:translate-x-0 transition-transform duration-500 skew-x-[-20deg]"></div>
          
          <!-- Decorative Grid -->
          <div class="absolute inset-0 opacity-10 group-hover/btn:opacity-20 pointer-events-none" 
               style="background-image: radial-gradient(circle, #f2ff00 1px, transparent 1px); background-size: 10px 10px;"></div>

          <!-- Content -->
          <div class="relative flex items-center justify-center gap-3">
            <span class="font-cyber text-sm tracking-[0.2em] text-cyber-yellow group-hover/btn:text-black transition-colors duration-300">
              LAUNCH_PROJECT
            </span>
            <div class="w-2 h-2 bg-cyber-yellow group-hover/btn:bg-black rotate-45 animate-pulse"></div>
          </div>

          <!-- Corner Tags -->
          <div class="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-cyber-yellow group-hover/btn:border-black"></div>
          <div class="absolute bottom-0 left-0 w-2 h-2 bg-cyber-yellow group-hover/btn:bg-black"></div>
          
          <!-- Technical HUD Text -->
          <span class="absolute bottom-1 right-2 text-[6px] font-mono text-cyber-yellow/40 group-hover/btn:text-black/40 uppercase tracking-tighter">
            EST_CONNECTION: SECURE
          </span>
        </a>

        <!-- GITHUB BUTTON -->
        <a 
          v-if="githubUrl"
          :href="githubUrl" 
          target="_blank"
          class="flex-1 group/btn relative py-4 px-8 bg-black border-l-4 border-cyber-blue overflow-hidden transition-all duration-300 hover:shadow-[0_0_20px_rgba(0,255,255,0.2)] clip-path-cyber"
        >
          <!-- Background Glitch Effect -->
          <div class="absolute inset-0 bg-cyber-blue opacity-0 group-hover/btn:opacity-100 translate-x-[100%] group-hover/btn:translate-x-0 transition-transform duration-500 skew-x-[20deg]"></div>
          
          <!-- Scanline overlay -->
          <div class="absolute inset-0 bg-scanlines opacity-5 group-hover/btn:opacity-20 pointer-events-none"></div>

          <!-- Content -->
          <div class="relative flex items-center justify-center gap-3">
            <svg class="w-5 h-5 fill-cyber-blue group-hover/btn:fill-black transition-colors duration-300" viewBox="0 0 24 24">
              <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/>
            </svg>
            <span class="font-cyber text-sm tracking-[0.2em] text-cyber-blue group-hover/btn:text-black transition-colors duration-300">
              SOURCE_CODE
            </span>
          </div>

          <!-- Corner Tags -->
          <div class="absolute top-0 right-0 w-2 h-2 bg-cyber-blue group-hover/btn:bg-black"></div>
          <div class="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-cyber-blue group-hover/btn:border-black"></div>

          <!-- Technical HUD Text -->
          <span class="absolute top-1 left-2 text-[6px] font-mono text-cyber-blue/40 group-hover/btn:text-black/40 uppercase tracking-tighter">
            REPOS: PUBLIC_ACCESS
          </span>
        </a>

        <!-- NO ACCESS MESSAGE -->
        <div 
          v-if="!websiteUrl && !githubUrl"
          class="w-full py-4 px-8 bg-cyber-red/10 border-l-4 border-cyber-red flex flex-col items-center justify-center gap-2 clip-path-cyber"
        >
          <div class="flex items-center gap-3">
            <div class="w-2 h-2 bg-cyber-red animate-ping"></div>
            <span class="font-cyber text-sm tracking-[0.2em] text-cyber-red">ACCESS_DENIED</span>
          </div>
          <span class="text-[8px] font-mono text-white/40 uppercase tracking-widest text-center">
            PROJECT_DATA_ENCRYPTED // CONTACT_ADMIN_FOR_DECRYPTION_KEY
          </span>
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
.clip-path-cyber {
  clip-path: polygon(
    0% 0%, 
    95% 0%, 
    100% 25%, 
    100% 100%, 
    5% 100%, 
    0% 75%
  );
}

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