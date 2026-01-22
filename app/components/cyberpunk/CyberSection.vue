<script setup lang="ts">
defineProps<{
  customClass?: string
}>()
</script>

<template>
  <section
    class="w-full flex flex-col justify-center relative px-4 md:px-8 lg:px-[12%] py-20 lg:py-32 bg-cyber-black/95 backdrop-blur-sm font-cyber min-h-screen"
    :class="customClass"
  >
    <slot />
  </section>
</template>
