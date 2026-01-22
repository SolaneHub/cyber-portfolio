<script setup lang="ts">
import { ref, onMounted, computed, watch, type Component } from 'vue'
import { useCyberText } from '~/composables/useCyberText'

interface Props {
  tag?: string | Component
  animation?: 'scramble' | 'glitch' | 'scrub' | 'typewriter' | 'none'
  text?: string
  duration?: number
  delay?: number
  class?: string
  autoTrigger?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  tag: 'div',
  animation: 'scramble',
  duration: 1.5,
  delay: 0,
  class: '',
  autoTrigger: true,
})

const textElement = ref<HTMLElement | null>(null)
const { scrambleReveal, glitchReveal, scrubReveal, typewriterReveal } = useCyberText()
const hasTriggered = ref(false)

const customClass = computed(() => {
  return `cyber-reveal-ins ${props.class} ${props.animation !== 'none' && !hasTriggered.value ? 'initial-hidden' : ''}`
})

const triggerAnimation = () => {
  if (!textElement.value || hasTriggered.value) return

  hasTriggered.value = true

  // Remove initial-hidden class immediately before animation starts to prevent flash?
  // Actually, GSAP handles opacity usually.
  // But if we remove the class via reactivity, we need to ensure GSAP takes over.
  // The 'initial-hidden' class sets opacity: 0.
  // Animations usually start from opacity: 0.

  const options = {
    duration: props.duration,
    delay: props.delay,
    autoTrigger: true, // Always true since we are manually triggering
  }

  const content = props.text || textElement.value.innerText

  switch (props.animation) {
    case 'scramble':
      scrambleReveal(textElement.value, content, options)
      break
    case 'glitch':
      glitchReveal(textElement.value, options)
      break
    case 'scrub':
      scrubReveal(textElement.value, options)
      break
    case 'typewriter':
      typewriterReveal(textElement.value, content, options)
      break
  }
}

onMounted(() => {
  if (props.autoTrigger) {
    triggerAnimation()
  }
})

watch(() => props.autoTrigger, (val) => {
  if (val) {
    triggerAnimation()
  }
})
</script>

<template>
  <component
    :is="tag"
    ref="textElement"
    :class="customClass"
  >
    <slot />
  </component>
</template>

<style scoped>
.initial-hidden {
  opacity: 0;
}
</style>
