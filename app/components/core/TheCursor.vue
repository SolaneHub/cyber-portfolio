<script setup lang="ts">
import { ref, onMounted, onUnmounted, watch } from 'vue'
import gsap from 'gsap'
import { useUiStore } from '~/stores/ui'

const uiStore = useUiStore()

// --- Configuration ---
const COLOR_PRIMARY = '#FCEE0A'
const COLOR_ACTIVE = '#00F0FF'
const TRAIL_LENGTH = 20

// --- Refs ---
const cursor = ref<HTMLElement | null>(null)
const cursorOuter = ref<HTMLElement | null>(null)
const trailElements = ref<(HTMLElement | null)[]>([])

// --- Event Handlers ---
const onMouseMove = (e: MouseEvent) => {
  const { clientX, clientY } = e

  // Lead Dot
  if (cursor.value) {
    gsap.to(cursor.value, {
      x: clientX,
      y: clientY,
      duration: 0.05,
      ease: 'power2.out',
    })
  }

  // HUD Brackets
  if (cursorOuter.value) {
    gsap.to(cursorOuter.value, {
      x: clientX,
      y: clientY,
      duration: 0.15,
      ease: 'power2.out',
    })
  }

  // Trail Sequence
  trailElements.value.forEach((el, index) => {
    if (el) {
      gsap.to(el, {
        x: clientX,
        y: clientY,
        opacity: 0.7 - (index * 0.03),
        duration: 0.15 + (index * 0.08),
        ease: 'power2.out',
        overwrite: 'auto',
      })
    }
  })
}

const onMouseDown = () => {
  if (cursorOuter.value) {
    gsap.to(cursorOuter.value, {
      scale: 0.8,
      rotate: -45,
      duration: 0.2,
    })
  }
}

const onMouseUp = () => {
  if (cursorOuter.value) {
    gsap.to(cursorOuter.value, {
      scale: 1,
      rotate: 0,
      duration: 0.2,
    })
  }
}

const onMouseEnterLink = () => {
  if (cursorOuter.value) {
    gsap.to(cursorOuter.value, {
      scale: 1.4,
      borderColor: COLOR_ACTIVE,
      rotate: 90,
      duration: 0.4,
      ease: 'back.out(1.7)',
    })
  }
  if (cursor.value) {
    gsap.to(cursor.value, {
      backgroundColor: COLOR_ACTIVE,
      duration: 0.3,
    })
  }
}

const onMouseLeaveLink = () => {
  if (cursorOuter.value) {
    gsap.to(cursorOuter.value, {
      scale: 1,
      borderColor: COLOR_PRIMARY,
      rotate: 0,
      duration: 0.4,
      ease: 'power2.out',
    })
  }
  if (cursor.value) {
    gsap.to(cursor.value, {
      backgroundColor: COLOR_PRIMARY,
      duration: 0.3,
    })
  }
}

// Watch global hover state from store
watch(() => uiStore.isHovering, (val) => {
  if (val) onMouseEnterLink()
  else onMouseLeaveLink()
})

const addListeners = (el: Element) => {
  el.addEventListener('mouseenter', onMouseEnterLink)
  el.addEventListener('mouseleave', onMouseLeaveLink)
}

const INTERACTIVE_SELECTORS = 'a, button, .cursor-pointer, input, textarea, [role="button"], video, svg path'

const selectAndAdd = () => {
  if (import.meta.client) {
    const links = document.querySelectorAll(INTERACTIVE_SELECTORS)
    links.forEach(addListeners)
  }
}

let observer: MutationObserver | null = null

onMounted(() => {
  if (!import.meta.client) return

  // Initialize centering with GSAP
  const elementsToCenter = [cursor.value, cursorOuter.value, ...trailElements.value].filter(el => el !== null)
  if (elementsToCenter.length > 0) {
    gsap.set(elementsToCenter, {
      xPercent: -50,
      yPercent: -50,
    })
  }

  // Trail elements start invisible
  const validTrails = trailElements.value.filter(el => el !== null)
  if (validTrails.length > 0) {
    gsap.set(validTrails, { opacity: 0 })
  }

  window.addEventListener('mousemove', onMouseMove)
  window.addEventListener('mousedown', onMouseDown)
  window.addEventListener('mouseup', onMouseUp)

  selectAndAdd()

  observer = new MutationObserver((mutations) => {
    mutations.forEach((mutation) => {
      mutation.addedNodes.forEach((node) => {
        if (node.nodeType === 1 && node instanceof Element) {
          if (node.matches(INTERACTIVE_SELECTORS)) {
            addListeners(node)
          }
          const nested = node.querySelectorAll(INTERACTIVE_SELECTORS)
          nested.forEach(addListeners)
        }
      })
    })
  })

  observer.observe(document.body, { childList: true, subtree: true })
})

onUnmounted(() => {
  if (!import.meta.client) return

  window.removeEventListener('mousemove', onMouseMove)
  window.removeEventListener('mousedown', onMouseDown)
  window.removeEventListener('mouseup', onMouseUp)

  if (observer) {
    observer.disconnect()
  }
})
</script>

<template>
  <div class="pointer-events-none fixed inset-0 z-[20000] hidden md:block">
    <!-- Digital Trail (Artifacts) -->
    <div
      v-for="i in TRAIL_LENGTH"
      :key="i"
      :ref="(el) => { if (el) trailElements[i-1] = el as HTMLElement }"
      class="pointer-events-none fixed left-0 top-0 size-1.5"
      :style="{
        backgroundColor: COLOR_PRIMARY,
        transform: `scale(${1.2 - ((i - 1) * 0.05)})`,
      }"
    />

    <!-- Main Dot -->
    <div
      ref="cursor"
      class="pointer-events-none fixed left-0 top-0 size-2"
      :style="{
        backgroundColor: COLOR_PRIMARY,
        boxShadow: `0 0 10px ${COLOR_PRIMARY}`,
      }"
    />

    <!-- HUD Brackets -->
    <div
      ref="cursorOuter"
      class="pointer-events-none fixed left-0 top-0 flex size-8 items-center justify-center"
    >
      <div
        class="absolute left-0 top-0 size-2.5 border-l-2 border-t-2"
        :style="{ borderColor: COLOR_PRIMARY }"
      />
      <div
        class="absolute bottom-0 right-0 size-2.5 border-b-2 border-r-2"
        :style="{ borderColor: COLOR_PRIMARY }"
      />
    </div>
  </div>
</template>

<style scoped>
:global(html), :global(body), :global(*) {
  cursor: none !important;
}

@media (width <= 768px) {
  :global(html), :global(body), :global(*) {
    cursor: auto !important;
  }
}
</style>
