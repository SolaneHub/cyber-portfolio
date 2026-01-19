<template>
  <section 
    :class="[
      'w-full flex flex-col justify-center relative',
      'lg:px-[12%] pr-2 py-20 lg:py-32',
      'bg-cyber-black/95 backdrop-blur-sm font-cyber min-h-screen',
      customClass
    ]"
  >
    <slot />
  </section>
</template>

<script setup lang="ts">
defineProps<{
  customClass?: string
}>();
</script>
