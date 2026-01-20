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
    
    if (!header || !infoBody || !gallerySection || !img || !text) return;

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

    // Animation for Digital Gallery Frames (Stacking in center)
    const frames = Array.from(gallerySection.querySelectorAll('.gallery-frame'));
    if (frames.length === 0) return;

    // Timeline con Pinning
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: gallerySection,
        start: "top 5%", 
        end: "+=1200", 
        scrub: true,   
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
          ease: "none",
          immediateRender: false
        }, i * 0.8);
    });
    
    tl.to({}, { duration: 0.5 });
  }, itemRef.value);
});

onUnmounted(() => {
  if (ctx) ctx.revert();
});
</script>

<template>
  <div 
    ref="itemRef"
    class="project-item group relative border-b border-white/5 last:border-b-0 flex flex-col"
  >
    <ProjectIntro :project="project" :index="index" />
    <ProjectGalleryStack v-if="project.gallery" :images="project.gallery" />
  </div>
</template>
