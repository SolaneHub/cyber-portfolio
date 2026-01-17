<template>
  <div ref="introWrapper" class="relative w-full h-[400vh] bg-[#020204] overflow-hidden">
    <!-- Fixed Viewport for the 3D Scene -->
    <div class="sticky top-0 left-0 w-full h-screen overflow-hidden perspective-container">
      
      <!-- Atmospheric Layers -->
      <div class="absolute inset-0 z-0">
        <div class="absolute inset-0 bg-noise opacity-[0.05]"></div>
        <div class="absolute inset-0 bg-gradient-to-b from-transparent via-cyan-950/10 to-[#020204] z-10"></div>
        <!-- Volumetric Glows -->
        <div class="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] bg-pink-600/10 blur-[150px] rounded-full"></div>
        <div class="absolute bottom-[-20%] right-[-10%] w-[60%] h-[60%] bg-cyan-600/10 blur-[150px] rounded-full"></div>
      </div>

      <!-- 3D World Container -->
      <div ref="world" class="world-3d">
        <!-- City Grid -->
        <div class="city-grid">
          <div v-for="n in 40" :key="n" 
               :class="['building-3d', `b-${n % 5}`]"
               :style="getBuildingStyle(n)">
            <!-- Building Sides -->
            <div class="side front"></div>
            <div class="side back"></div>
            <div class="side left"></div>
            <div class="side right"></div>
            <div class="side top"></div>
            <!-- Neon Accents -->
            <div class="neon-line" :style="{ backgroundColor: n % 3 === 0 ? '#00f3ff' : '#ff003c' }"></div>
          </div>
        </div>

        <!-- Flying Light Streaks (Traffic) -->
        <div class="traffic-container">
          <div v-for="i in 15" :key="'t'+i" class="traffic-line" :style="getTrafficStyle(i)"></div>
        </div>
      </div>

      <!-- Floating Logo / Title Overlay -->
      <div ref="overlay" class="absolute inset-0 flex flex-col items-center justify-center z-40 pointer-events-none">
        <h1 class="logo-text text-8xl md:text-[12rem] font-black tracking-tighter opacity-0 scale-150">
          CYBER<span class="text-cyan-500">_</span>
        </h1>
        <div class="hud-box opacity-0 mt-4 px-6 py-2 border border-cyan-500/30 bg-cyan-500/5 backdrop-blur-sm">
          <p class="font-mono text-xs tracking-[0.5em] text-cyan-400">NEO_CITY // ALT_REALITY</p>
        </div>
      </div>

      <!-- Fog/Depth Blur Overlay -->
      <div class="absolute inset-0 pointer-events-none z-30 bg-depth-fog"></div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const introWrapper = ref<HTMLElement | null>(null);
const world = ref<HTMLElement | null>(null);
const overlay = ref<HTMLElement | null>(null);

const getBuildingStyle = (i: number) => {
  const x = (i % 8) * 300 - 1050;
  const z = Math.floor(i / 8) * 400 - 1000;
  const h = 150 + Math.random() * 400;
  const delay = Math.random() * 2;
  return {
    transform: `translateX(${x}px) translateZ(${z}px)`,
    height: `${h}px`,
    animationDelay: `${delay}s`
  };
};

const getTrafficStyle = (i: number) => {
  const x = (Math.random() - 0.5) * 2000;
  const z = (Math.random() - 0.5) * 2000;
  const y = Math.random() * 400;
  return {
    transform: `translateX(${x}px) translateY(${y}px) translateZ(${z}px)`,
    width: `${100 + Math.random() * 200}px`,
    animationDelay: `${Math.random() * 5}s`
  };
};

onMounted(() => {
  if (!introWrapper.value || !world.value) return;

  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: introWrapper.value,
      start: "top top",
      end: "bottom bottom",
      scrub: 1.5,
    }
  });

  // Initial State: Camera High Above (Top-Down-ish)
  gsap.set(world.value, { 
    rotationX: 75, 
    z: -1000, 
    y: 500 
  });

  // Animation Sequence
  tl.to('.logo-text', { opacity: 1, scale: 1, duration: 1, ease: "power4.out" })
    .to('.hud-box', { opacity: 1, y: 0, duration: 0.5 }, "-=0.5")
    
    // The Plunge: Move camera through the city
    .to(world.value, {
      rotationX: 15, // Flatten perspective as we descend
      z: 2500,       // Zoom "past" the buildings
      y: -200,       // Shift vertical focus
      duration: 4,
      ease: "power2.inOut"
    }, 0)

    // Logo disappears as we dive in
    .to(overlay.value, {
      opacity: 0,
      scale: 0.8,
      filter: 'blur(20px)',
      duration: 1.5
    }, 1)

    // Buildings "lighting up" more as we get closer
    .to('.building-3d', {
      filter: 'brightness(1.5)',
      duration: 2
    }, 1);
});
</script>

<style scoped>
.perspective-container {
  perspective: 1200px;
  perspective-origin: 50% 40%;
}

.world-3d {
  position: absolute;
  width: 100%;
  height: 100%;
  transform-style: preserve-3d;
  will-change: transform;
}

.city-grid {
  position: absolute;
  top: 50%;
  left: 50%;
  transform-style: preserve-3d;
}

.building-3d {
  position: absolute;
  width: 120px;
  background: rgba(10, 10, 15, 0.95);
  transform-style: preserve-3d;
  border: 1px solid rgba(0, 243, 255, 0.2);
}

.side {
  position: absolute;
  width: 100%;
  height: 100%;
  background: linear-gradient(to bottom, #0a0a0f, #020204);
  border: 1px solid rgba(255, 255, 255, 0.05);
}

.front { transform: translateZ(60px); }
.back  { transform: rotateY(180deg) translateZ(60px); }
.left  { transform: rotateY(-90deg) translateZ(60px); }
.right { transform: rotateY(90deg) translateZ(60px); }
.top   { 
  height: 120px; 
  top: 0; 
  transform: rotateX(90deg) translateZ(60px); 
  background: #111;
  border: 2px solid rgba(0, 243, 255, 0.4);
  box-shadow: inset 0 0 20px rgba(0, 243, 255, 0.2);
}

.neon-line {
  position: absolute;
  width: 2px;
  height: 80%;
  top: 10%;
  right: -1px;
  box-shadow: 0 0 10px currentColor;
}

.traffic-container {
  transform-style: preserve-3d;
}

.traffic-line {
  position: absolute;
  height: 1px;
  background: linear-gradient(to right, transparent, #00f3ff, transparent);
  opacity: 0.6;
  box-shadow: 0 0 10px #00f3ff;
  animation: trafficMove 4s linear infinite;
}

@keyframes trafficMove {
  from { transform: translateX(-1000px) translateZ(var(--tw-translate-z)); }
  to { transform: translateX(1000px) translateZ(var(--tw-translate-z)); }
}

.bg-depth-fog {
  background: radial-gradient(circle at 50% 50%, transparent 0%, rgba(2, 2, 4, 0.8) 100%);
}

.bg-noise {
  background-image: url('https://grainy-gradients.vercel.app/noise.svg');
}

.logo-text {
  color: white;
  text-shadow: 
    0 0 10px rgba(0, 243, 255, 0.8),
    0 0 40px rgba(0, 243, 255, 0.4);
}
</style>