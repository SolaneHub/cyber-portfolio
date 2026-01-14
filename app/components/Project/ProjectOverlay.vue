<template>
  <div 
    v-if="store.selectedProject" 
    class="fixed inset-0 z-50 flex flex-col pointer-events-none"
  >
    <!-- Background Layer (expands from center or simple fade for now) -->
    <div 
      ref="bgRef"
      class="absolute inset-0 w-full h-full origin-bottom transform scale-y-0"
      :style="{ backgroundColor: store.selectedProject.color }"
    ></div>

    <!-- Content Container -->
    <div class="relative z-10 w-full h-full flex flex-col justify-between p-8 md:p-16 text-white overflow-hidden">
      
      <!-- Close Button -->
      <button 
        ref="closeBtnRef"
        @click="close"
        class="self-end text-lg font-bold uppercase tracking-widest hover:opacity-70 opacity-0 pointer-events-auto mix-blend-difference"
      >
        [ Close ]
      </button>

      <!-- Main Content -->
      <div class="flex flex-col gap-6 max-w-4xl mt-auto mb-20">
        <div ref="metaRef" class="flex gap-8 text-sm md:text-base font-mono opacity-0 mix-blend-difference">
          <span>{{ store.selectedProject.year }}</span>
          <span>{{ store.selectedProject.role }}</span>
        </div>
        
        <h1 ref="titleRef" class="text-[12vw] leading-[0.8] font-bold uppercase opacity-0 translate-y-20 mix-blend-difference">
          {{ store.selectedProject.name }}
        </h1>
        
        <p ref="descRef" class="text-xl md:text-2xl max-w-2xl font-light opacity-0 translate-y-10 mix-blend-difference">
          {{ store.selectedProject.description }}
        </p>
      </div>

    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, watch, onMounted } from 'vue';
import { useProjectStore } from '~/stores/projectStore';
import gsap from 'gsap';

const store = useProjectStore();
const bgRef = ref(null);
const titleRef = ref(null);
const descRef = ref(null);
const metaRef = ref(null);
const closeBtnRef = ref(null);

const tl = gsap.timeline({ paused: true });

const close = () => {
  store.closeProject();
};

// Animation Sequence
const playEnter = () => {
  if (!bgRef.value) return;

  // Reset timeline
  tl.clear();

  tl.to(bgRef.value, {
    scaleY: 1,
    duration: 1.2,
    ease: 'power4.inOut', // "Dramatic" ease common in awwwards
  })
  .to([titleRef.value], {
    y: 0,
    opacity: 1,
    duration: 1,
    ease: 'power3.out',
    stagger: 0.1
  }, '-=0.6')
  .to([metaRef.value, descRef.value, closeBtnRef.value], {
    y: 0,
    opacity: 1,
    duration: 0.8,
    ease: 'power2.out',
    stagger: 0.1
  }, '-=0.8');

  tl.play();
};

const playExit = () => {
  if (!bgRef.value) return;
  
  const exitTl = gsap.timeline();
  
  exitTl.to([titleRef.value, descRef.value, metaRef.value, closeBtnRef.value], {
    opacity: 0,
    y: -20,
    duration: 0.5,
    ease: 'power2.in'
  })
  .to(bgRef.value, {
    scaleY: 0,
    transformOrigin: 'top', // Exit to top
    duration: 0.8,
    ease: 'power4.inOut'
  });
};

watch(() => store.isTransitioning, (isOpen) => {
  if (isOpen) {
    // Small delay to let DOM render v-if
    setTimeout(playEnter, 10);
  } else {
    playExit();
  }
});
</script>
