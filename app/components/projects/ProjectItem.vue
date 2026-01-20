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

    // Wait for Gallery Stack to pin and expand height
    setTimeout(() => {
      // PIN HEADER
      ScrollTrigger.create({
        trigger: item,
        start: "top top",
        endTrigger: gallerySection, // Use the gallery section (which expands) as the end
        end: "bottom+=300px bottom", // Extend pin duration to cover the exit animation
        pin: header,
        pinSpacing: false,
        anticipatePin: 1,
        refreshPriority: -1 // Calculate this AFTER the gallery pin
      });
      
      ScrollTrigger.refresh();
    }, 500);

    // Entry animation for infoBody
    const infoScroll = {
      trigger: item,
      start: "top bottom",
      end: "top 20%",
      scrub: 1,
      invalidateOnRefresh: true
    };

    // Text Reveal
    gsap.fromTo(text,
      { y: 100, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        ease: "power2.out",
        scrollTrigger: infoScroll,
        immediateRender: false
      }
    );

    // Image Reveal
    gsap.fromTo(img, 
      { scale: 1.2, filter: 'grayscale(100%)' },
      {
        scale: 1.0,
        filter: 'grayscale(0%)',
        ease: "power2.out",
        scrollTrigger: infoScroll,
        immediateRender: false
      }
    );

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
    <ProjectGalleryStack 
      v-if="project.gallery" 
      :images="project.gallery" 
      :website-url="project.websiteUrl"
      :github-url="project.githubUrl"
    />
  </div>
</template>
