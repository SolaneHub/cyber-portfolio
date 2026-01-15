<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import gsap from 'gsap'

const cursor = ref(null)
const cursorOuter = ref(null)

const onMouseMove = (e) => {
  const { clientX, clientY } = e
  
  gsap.to(cursor.value, {
    x: clientX,
    y: clientY,
    duration: 0.1,
    ease: 'power2.out'
  })
  
  gsap.to(cursorOuter.value, {
    x: clientX,
    y: clientY,
    duration: 0.5,
    ease: 'power2.out'
  })
}

const onMouseDown = () => {
  gsap.to([cursor.value, cursorOuter.value], {
    scale: 0.8,
    duration: 0.2
  })
}

const onMouseUp = () => {
  gsap.to([cursor.value, cursorOuter.value], {
    scale: 1,
    duration: 0.2
  })
}

const onMouseEnterLink = () => {
  gsap.to(cursorOuter.value, {
    scale: 2.5,
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
    borderColor: 'rgba(255, 255, 255, 0.8)',
    borderWidth: '1px',
    duration: 0.3
  })
  gsap.to(cursor.value, {
    scale: 0,
    duration: 0.3
  })
}

const onMouseLeaveLink = () => {
  gsap.to(cursorOuter.value, {
    scale: 1,
    backgroundColor: 'transparent',
    borderColor: 'rgba(255, 255, 255, 0.5)',
    borderWidth: '1px',
    duration: 0.3
  })
  gsap.to(cursor.value, {
    scale: 1,
    duration: 0.3
  })
}

onMounted(() => {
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
  
  // Observe DOM changes to attach listeners to new elements
  const observer = new MutationObserver((mutations) => {
    mutations.forEach((mutation) => {
      mutation.addedNodes.forEach((node) => {
        if (node.nodeType === 1) { // Element node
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
})
</script>

<template>
  <div class="hidden md:block pointer-events-none fixed inset-0 z-[9999]">
    <div ref="cursor" class="fixed top-0 left-0 w-2 h-2 bg-white rounded-full -translate-x-1/2 -translate-y-1/2 mix-blend-difference"/>
    <div ref="cursorOuter" class="fixed top-0 left-0 w-10 h-10 border border-white/50 rounded-full -translate-x-1/2 -translate-y-1/2 mix-blend-difference"/>
  </div>
</template>

<style scoped>
/* Ensure the default cursor is hidden on the whole page */
:global(html), :global(body), :global(*) {
  cursor: none !important;
}

@media (max-width: 768px) {
  :global(html), :global(body), :global(*) {
    cursor: auto !important;
  }
}
</style>