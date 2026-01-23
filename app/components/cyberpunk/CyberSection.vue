<script setup lang="ts">
defineProps<{
  customClass?: string
}>()
</script>

<template>
  <section
    class="bg-cyber-black/95 relative flex min-h-screen w-full flex-col justify-center py-20 pr-2 font-cyber backdrop-blur-sm lg:px-[12%] lg:py-32"
    :class="customClass"
  >
    <slot />
  </section>
</template>
