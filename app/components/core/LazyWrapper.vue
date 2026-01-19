<template>
  <div ref="target" :style="{ minHeight: minHeight }">
    <slot v-if="shouldRender" />
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue';

const props = defineProps({
  minHeight: {
    type: String,
    default: '100vh' // Altezza stimata del contenuto per evitare salti di scroll
  },
  threshold: {
    type: Number,
    default: 0.1
  },
  rootMargin: {
    type: String,
    default: '600px 0px 600px 0px' // Carica 600px prima di entrare nel viewport
  }
});

const target = ref<HTMLElement | null>(null);
const shouldRender = ref(false);
let observer: IntersectionObserver | null = null;

onMounted(() => {
  if (!target.value) return;

  observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      // Renderizza se entra nel viewport o è vicino
      if (entry.isIntersecting) {
        shouldRender.value = true;
      } else {
        // Aggressive unmounting to free up resources and GPU layers
        shouldRender.value = false; 
      }
    });
  }, {
    rootMargin: props.rootMargin,
    threshold: props.threshold
  });

  observer.observe(target.value);
});

onUnmounted(() => {
  if (observer) observer.disconnect();
});
</script>