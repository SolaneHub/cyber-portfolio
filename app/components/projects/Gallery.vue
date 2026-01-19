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
    const items = document.querySelectorAll('.project-item');
    
    items.forEach((item) => {
      const img = item.querySelector('img');
      const text = item.querySelector('p');
      if (!img || !text) return;

      // Linked scroll settings for instantaneous response
      const linkedScroll = {
        trigger: item,
        start: "top bottom",
        end: "top top",
        scrub: true, // Instant mapping to scroll position
      };

      // Text animation: starts from exactly 907
      gsap.fromTo(text,
        { y: 907, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          ease: "none",
          scrollTrigger: linkedScroll
        }
      );

      // Image animation: starts from exactly 2.0 scale
      gsap.fromTo(img, 
        { scale: 2.0, filter: 'grayscale(100%)' },
        {
          scale: 1.0,
          filter: 'grayscale(0%)',
          ease: "none",
          scrollTrigger: linkedScroll
        }
      );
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
        class="project-item group relative py-20 lg:py-32 border-b border-white/5 last:border-b-0 flex flex-col gap-8 min-h-screen"
      >
        <!-- Project Number / Index -->
        <div class="absolute left-0 top-12 flex items-center gap-4 z-30">
          <span class="text-[10px] font-mono text-white/30 tracking-widest uppercase">Project_</span>
          <span class="text-xl font-cyber text-cyber-yellow">01</span>
        </div>

        <!-- Top Header: Title & Info -->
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

        <!-- Bottom Content: Description & Image side by side -->
        <div class="flex flex-col lg:flex-row gap-4 lg:gap-8 items-start w-full justify-start">
          <!-- Text Content (Left) -->
          <div class="relative z-20 w-full lg:w-1/3 shrink-0">
            <p class="text-white/40 font-mono text-sm lg:text-lg leading-relaxed">
              {{ project.description }}
            </p>
          </div>

          <!-- Image Frame (Right) -->
          <div class="w-full lg:w-[45%] z-[9999]">
            <div class="project-image-frame relative aspect-[16/9] overflow-hidden bg-white/5 border border-white/10 shadow-2xl group/img cursor-pointer">
              <img 
                :src="project.image" 
                :alt="project.name"
                class="w-full h-full object-cover grayscale transition-all duration-1000 group-hover/img:grayscale-0"
              />
              
              <!-- Cyberpunk Hover Overlay (Extreme Detail) -->
              <div class="absolute inset-0 pointer-events-none opacity-0 group-hover/img:opacity-100 transition-opacity duration-300 overflow-hidden">
                <!-- Glitchy Yellow Tint & Scanlines -->
                <div class="absolute inset-0 bg-cyber-yellow/10 mix-blend-color-dodge"></div>
                <div class="absolute inset-0 bg-scanlines opacity-30"></div>
                
                <!-- HUD: Corner Coordinates -->
                <div class="absolute top-2 left-2 flex flex-col font-mono text-[8px] text-cyber-yellow/80 leading-none">
                  <span>LAT: 35.6895° N</span>
                  <span>LON: 139.6917° E</span>
                </div>
                <div class="absolute bottom-2 left-2 flex flex-col font-mono text-[8px] text-cyber-yellow/80 leading-none">
                  <span>FRM_BUFF: 1024_01</span>
                  <span>SYNC: ACTIVE</span>
                </div>

                <!-- HUD: Side Status Bars -->
                <div class="absolute left-2 top-1/2 -translate-y-1/2 flex flex-col gap-1">
                  <div v-for="i in 4" :key="i" class="w-1 h-4 border border-cyber-yellow/30" :class="{'bg-cyber-yellow/50 animate-pulse': i < 3}"></div>
                </div>
                <div class="absolute right-2 top-1/2 -translate-y-1/2 flex flex-col gap-1 items-end">
                  <span class="text-[6px] font-mono text-cyber-yellow/60 uppercase">Load_Proc</span>
                  <div class="w-8 h-1 bg-cyber-yellow/20 relative overflow-hidden">
                    <div class="absolute inset-0 bg-cyber-yellow animate-[loading_2s_infinite]"></div>
                  </div>
                </div>

                <!-- HUD: Central Targeting (Reduced) -->
                <div class="absolute inset-8 border border-cyber-yellow/5"></div>
                <div class="absolute top-0 left-0 w-6 h-6 border-t border-l border-cyber-yellow"></div>
                <div class="absolute top-0 right-0 w-6 h-6 border-t border-r border-cyber-yellow"></div>
                <div class="absolute bottom-0 left-0 w-6 h-6 border-b border-l border-cyber-yellow"></div>
                <div class="absolute bottom-0 right-0 w-6 h-6 border-b border-r border-cyber-yellow"></div>
                
                <!-- HUD: Top Right Status -->
                <div class="absolute top-2 right-2 text-right">
                  <div class="text-[10px] font-mono text-cyber-yellow font-bold tracking-widest uppercase flex items-center gap-2 justify-end">
                    <span class="w-2 h-2 rounded-full bg-cyber-yellow animate-pulse shadow-[0_0_8px_#FCEE0A]"></span>
                    LINK_ESTABLISHED
                  </div>
                  <div class="text-[8px] font-mono text-cyber-yellow/60 uppercase">Rec_Stream: 4K_60FPS</div>
                </div>

                <!-- HUD: Bottom Scrolling Data -->
                <div class="absolute bottom-2 right-2 w-32 h-4 overflow-hidden border-t border-cyber-yellow/20 pt-1">
                  <div class="text-[6px] font-mono text-cyber-yellow/40 animate-[scrollText_5s_linear_infinite] whitespace-nowrap">
                    SYSTEM_BOOT_V.2.0.77 // ENCRYPTING_SESSION // UPLOADING_CONSCIOUSNESS...
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Camera Shot Section (Below & Centered) -->
        <div class="mt-32 lg:mt-48 w-full flex flex-col items-center">
          <div class="relative w-full lg:w-3/5 aspect-video overflow-hidden border border-white/5 bg-white/5 shadow-2xl group/camera">
            <!-- Placeholder for 1920x1080 image -->
            <img 
              :src="project.image" 
              class="w-full h-full object-cover grayscale opacity-50 group-hover/camera:grayscale-0 group-hover/camera:opacity-100 transition-all duration-1000"
            />

            <!-- Camera Viewfinder Overlay -->
            <div class="absolute inset-0 pointer-events-none p-4 lg:p-8 flex flex-col justify-between">
              <!-- Top UI -->
              <div class="flex justify-between items-start font-mono text-[10px] lg:text-xs text-cyber-yellow tracking-widest uppercase">
                <div class="flex flex-col gap-1">
                  <div class="flex items-center gap-2">
                    <span class="w-3 h-3 bg-red-600 rounded-full animate-pulse"></span>
                    <span>REC [00:42:18:04]</span>
                  </div>
                  <div class="opacity-60">RAW // 12-BIT // LOG_C</div>
                </div>
                <div class="text-right">
                  <div>1920x1080 // 60FPS</div>
                  <div class="opacity-60">STB: ACTIVE</div>
                </div>
              </div>

              <!-- Center Crosshair -->
              <div class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 flex items-center justify-center">
                <div class="w-full h-px bg-cyber-yellow/20"></div>
                <div class="h-full w-px bg-cyber-yellow/20 absolute"></div>
                <div class="absolute w-8 h-8 border border-cyber-yellow/40 rounded-full"></div>
              </div>

              <!-- Bottom UI -->
              <div class="flex justify-between items-end font-mono text-[10px] lg:text-xs text-cyber-yellow tracking-widest uppercase">
                <div class="flex gap-8">
                  <div class="flex flex-col">
                    <span class="opacity-40 text-[8px]">ISO</span>
                    <span>800</span>
                  </div>
                  <div class="flex flex-col">
                    <span class="opacity-40 text-[8px]">SHUTTER</span>
                    <span>1/125</span>
                  </div>
                  <div class="flex flex-col">
                    <span class="opacity-40 text-[8px]">F-STOP</span>
                    <span>f/2.8</span>
                  </div>
                </div>
                <div class="flex items-center gap-4">
                  <div class="w-12 h-4 border border-cyber-yellow/40 p-0.5">
                    <div class="w-3/4 h-full bg-cyber-yellow/60"></div>
                  </div>
                  <span>BATT 75%</span>
                </div>
              </div>

              <!-- Corner Borders -->
              <div class="absolute top-4 left-4 w-12 h-12 border-t-2 border-l-2 border-cyber-yellow/40"></div>
              <div class="absolute top-4 right-4 w-12 h-12 border-t-2 border-r-2 border-cyber-yellow/40"></div>
              <div class="absolute bottom-4 left-4 w-12 h-12 border-b-2 border-l-2 border-cyber-yellow/40"></div>
              <div class="absolute bottom-4 right-4 w-12 h-12 border-b-2 border-r-2 border-cyber-yellow/40"></div>
            </div>

            <!-- Scanner Bar (Decorative) -->
            <div class="absolute top-0 left-0 w-full h-[2px] bg-cyber-yellow/20 shadow-[0_0_15px_#FCEE0A] animate-[scanner_4s_linear_infinite]"></div>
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
