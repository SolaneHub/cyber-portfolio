<script setup lang="ts">
import { ref, onMounted, computed, type Component } from 'vue'
import { useCyberText } from '~/composables/useCyberText'

interface Props {
  tag?: string | Component
  animation?: 'scramble' | 'glitch' | 'scrub' | 'typewriter' | 'none'
  text?: string // Optional: if provided, overrides slot content for scramble/typewriter effects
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

const customClass = computed(() => {
  return `cyber-reveal-ins ${props.class} ${props.animation !== 'none' ? 'initial-hidden' : ''}`
})

onMounted(() => {
  if (!textElement.value || !props.autoTrigger) return

  const options = {
    duration: props.duration,
    delay: props.delay,
    autoTrigger: props.autoTrigger,
  }

  // Determine content to animate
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
