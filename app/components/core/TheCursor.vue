<script setup>
import { ref, onMounted, onUnmounted, watch } from 'vue'
import gsap from 'gsap'
import { useUiStore } from '~/stores/uiStore'

const uiStore = useUiStore()
const cursor = ref(null)
const cursorOuter = ref(null)
const trailElements = ref([])
let trailTimeout = null

const onMouseMove = (e) => {
  const { clientX, clientY } = e
  
  // Lead Dot
  gsap.to(cursor.value, {
    x: clientX,
    y: clientY,
    duration: 0.05,
    ease: 'power2.out'
  })
  
  // HUD Brackets
  gsap.to(cursorOuter.value, {
    x: clientX,
    y: clientY,
    duration: 0.15,
    ease: 'power2.out'
  })

  // Trail Sequence (Strong Afterimage Effect)
  trailElements.value.forEach((el, index) => {
    if (el) {
      gsap.to(el, {
        x: clientX,
        y: clientY,
        opacity: 0.8 - (index * 0.08),
        duration: 0.2 + (index * 0.12), // Significantly more lag for a longer trail
        ease: 'power2.out',
        overwrite: 'auto'
      })
    }
  })

  // Hide trail elements when movement stops
  clearTimeout(trailTimeout)
  trailTimeout = setTimeout(() => {
    trailElements.value.forEach((el) => {
      if (el) {
        gsap.to(el, {
          opacity: 0,
          duration: 0.4,
          ease: 'power2.inOut'
        })
      }
    })
  }, 50)
}

const onMouseDown = () => {
  gsap.to(cursorOuter.value, {
    scale: 0.8,
    rotate: -45,
    duration: 0.2
  })
}

const onMouseUp = () => {
  gsap.to(cursorOuter.value, {
    scale: 1,
    rotate: 0,
    duration: 0.2
  })
}

const onMouseEnterLink = () => {
  const color = '#00F0FF' // Use hex directly for safety
  gsap.to(cursorOuter.value, {
    scale: 1.4,
    borderColor: color,
    rotate: 90,
    duration: 0.4,
    ease: 'back.out(1.7)'
  })
  gsap.to(cursor.value, {
    backgroundColor: color,
    duration: 0.3
  })
}

const onMouseLeaveLink = () => {
  const color = '#FCEE0A' // Use hex directly for safety
  gsap.to(cursorOuter.value, {
    scale: 1,
    borderColor: color,
    rotate: 0,
    duration: 0.4,
    ease: 'power2.out'
  })
  gsap.to(cursor.value, {
    backgroundColor: color,
    duration: 0.3
  })
}

// Watch global hover state
watch(() => uiStore.isHovering, (val) => {
  if (val) onMouseEnterLink()
  else onMouseLeaveLink()
})

onMounted(() => {
  // Initialize centering with GSAP
  gsap.set([cursor.value, cursorOuter.value, ...trailElements.value], {
    xPercent: -50,
    yPercent: -50
  })

  // Trail elements start invisible
  gsap.set(trailElements.value, { opacity: 0 })

  window.addEventListener('mousemove', onMouseMove)
  window.addEventListener('mousedown', onMouseDown)
  window.addEventListener('mouseup', onMouseUp)
  
  const addListeners = (el) => {
    el.addEventListener('mouseenter', onMouseEnterLink)
    el.addEventListener('mouseleave', onMouseLeaveLink)
  }

  const selectAndAdd = () => {
    const links = document.querySelectorAll('a, button, .cursor-pointer, input, textarea, [role="button"], video, svg path')
    links.forEach(addListeners)
  }
  
  selectAndAdd()
  
  const observer = new MutationObserver((mutations) => {
    mutations.forEach((mutation) => {
      mutation.addedNodes.forEach((node) => {
        if (node.nodeType === 1) {
          if (node.matches('a, button, .cursor-pointer, input, textarea, [role="button"], video, svg path')) {
            addListeners(node)
          }
          const nested = node.querySelectorAll('a, button, .cursor-pointer, input, textarea, [role="button"], video, svg path')
          nested.forEach(addListeners)
        }
      })
    })
  })
  
  observer.observe(document.body, { childList: true, subtree: true })
})

onUnmounted(() => {
  window.removeEventListener('mousemove', onMouseMove)
  window.removeEventListener('mousedown', onMouseDown)
  window.removeEventListener('mouseup', onMouseUp)
  clearTimeout(trailTimeout)
})
</script>

<template>
  <div class="hidden md:block pointer-events-none fixed inset-0 z-[9999]">
    
    <!-- Digital Trail (Artifacts) -->
    <div 
      v-for="i in 8" 
      :key="i"
      :ref="el => { if (el) trailElements[i-1] = el }"
      class="fixed top-0 left-0 w-1.5 h-1.5 bg-[#FCEE0A]"
      :style="{ 
        backgroundColor: '#FCEE0A',
        scale: 1 - ((i - 1) * 0.1)
      }"
    />

    <!-- Main Dot -->
    <div ref="cursor" class="fixed top-0 left-0 w-2 h-2 bg-[#FCEE0A] shadow-[0_0_10px_#FCEE0A]" :style="{ backgroundColor: '#FCEE0A' }"/>
    
    <!-- HUD Brackets -->
    <div ref="cursorOuter" class="fixed top-0 left-0 w-8 h-8 flex items-center justify-center">
      <div class="absolute top-0 left-0 w-2.5 h-2.5 border-t-2 border-l-2 border-[#FCEE0A]" :style="{ borderColor: '#FCEE0A' }"/>
      <div class="absolute bottom-0 right-0 w-2.5 h-2.5 border-b-2 border-r-2 border-[#FCEE0A]" :style="{ borderColor: '#FCEE0A' }"/>
    </div>
  </div>
</template>

<style scoped>
:global(html), :global(body), :global(*) {
  cursor: none !important;
}

@media (max-width: 768px) {
  :global(html), :global(body), :global(*) {
    cursor: auto !important;
  }
}
</style>