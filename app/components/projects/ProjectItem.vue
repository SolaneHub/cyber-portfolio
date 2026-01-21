<script setup lang="ts">
import { onMounted, onUnmounted, ref, nextTick } from 'vue';
import type { ProjectData } from '~/stores/projects';
import ProjectIntro from './ProjectIntro.vue';
import ProjectGalleryStack from './ProjectGalleryStack.vue';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

const props = defineProps<{
  project: ProjectData;
  index: number;
}>();

const itemRef = ref<HTMLElement | null>(null);
let ctx: gsap.Context;

onMounted(async () => {
  await nextTick();
  if (!itemRef.value) return;

  ctx = gsap.context(() => {
    const item = itemRef.value!;
    const header = item.querySelector('.project-header') as HTMLElement;
    const infoBody = item.querySelector('.project-info-body') as HTMLElement;
    const gallerySection = item.querySelector('.gallery-section') as HTMLElement;
    const img = item.querySelector('.project-image-frame img');
    const text = item.querySelector('.project-description-text');
    const scroller = document.getElementById('main-content');
    const imageFrame = item.querySelector('.project-image-frame');

    if (!header || !infoBody || !gallerySection || !img || !text || !imageFrame) return;

    // 1. INITIAL STATES (GSAP ONLY)
    gsap.set(img, { 
      scale: 1.4, 
      filter: 'grayscale(100%)',
      opacity: 0.8 
    });
    gsap.set(text, { y: 400, opacity: 0 });

    // 2. PIN HEADER
    ScrollTrigger.create({
      trigger: item,
      scroller: scroller || window,
      start: "top top",
      endTrigger: gallerySection, 
      end: "bottom+=300px bottom",
      pin: header,
      pinSpacing: false,
      anticipatePin: 1,
      pinType: 'transform',
      refreshPriority: -1 
    });

    // 3. SCROLL TIMELINE (Sincronizzata con Lenis)
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: item,
        scroller: scroller || window,
        start: "top bottom",
        end: "top top",
        scrub: 0.1, // Minimal smoothing for fluid sync without catchup lag
        invalidateOnRefresh: true,
        fastScrollEnd: true
      }
    });

    tl.to(text, {
      y: 0,
      opacity: 1,
      ease: "none"
    }, 0);

    tl.to(img, {
      scale: 1,
      filter: 'grayscale(0%)',
      opacity: 1,
      ease: "none"
    }, 0);

    // 4. HOVER ANIMATIONS (GSAP ONLY)
    const hoverTl = gsap.timeline({ paused: true });
    hoverTl.to(imageFrame, { borderColor: 'rgba(0, 240, 255, 0.5)', duration: 0.3 });
    
    item.addEventListener('mouseenter', () => hoverTl.play());
    item.addEventListener('mouseleave', () => hoverTl.reverse());

  }, itemRef.value);
});

onUnmounted(() => {
  if (ctx) ctx.revert();
});
</script>

<template>
  <div ref="itemRef" class="project-item group relative border-b border-white/5 last:border-b-0 flex flex-col">
    <ProjectIntro :project="project" :index="index" />
    <ProjectGalleryStack v-if="project.gallery" :images="project.gallery" :website-url="project.websiteUrl"
      :github-url="project.githubUrl" />
  </div>
</template>
