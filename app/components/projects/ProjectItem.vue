<script setup lang="ts">
import { onMounted, onUnmounted, ref, nextTick } from 'vue'
import type { ProjectData } from '~/stores/projects'
import ProjectIntro from './ProjectIntro.vue'
import gsap from 'gsap'

defineProps<{
  project: ProjectData
  index: number
}>()

const itemRef = ref<HTMLElement | null>(null)
let ctx: gsap.Context

onMounted(async () => {
  await nextTick()
  if (!itemRef.value) return

  ctx = gsap.context(() => {
    const item = itemRef.value!
    const header = item.querySelector('.project-header') as HTMLElement
    const text = item.querySelector('.project-description-text')
    const scroller = document.getElementById('main-content')

    if (!header || !text) return

    // 1. INITIAL STATES (GSAP ONLY)
    gsap.set(text, { y: 400, opacity: 0 })

    // 2. SCROLL TIMELINE (Sincronizzata con Lenis)
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: item,
        scroller: scroller || window,
        start: 'top bottom',
        end: 'top top',
        scrub: 0.1, // Minimal smoothing for fluid sync without catchup lag
        invalidateOnRefresh: true,
        fastScrollEnd: true,
      },
    })

    tl.to(text, {
      y: 0,
      opacity: 1,
      ease: 'none',
    }, 0)
  }, itemRef.value)
})

onUnmounted(() => {
  if (ctx) ctx.revert()
})
</script>

<template>
  <div
    ref="itemRef"
    class="project-item group relative border-b border-white/5 last:border-b-0"
  >
    <ProjectIntro
      :project="project"
      :index="index"
    />
  </div>
</template>
