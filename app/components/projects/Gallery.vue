<script setup lang="ts">
import { useProjectStore } from '~/stores/projects';
import CyberSection from '~/components/cyberpunk/CyberSection.vue';
import ProjectItem from './ProjectItem.vue';

const store = useProjectStore();
</script>

<template>
  <CyberSection>
    <div class="relative z-10 flex flex-col">
      <ProjectItem 
        v-for="(project, id, index) in store.details" 
        :key="id"
        :project="project"
        :index="index"
      />
    </div>
  </CyberSection>
</template>
