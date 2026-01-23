<script setup lang="ts">
import { useProjectStore, type ProjectData } from '~/stores/projects'
import CyberSection from '~/components/cyberpunk/CyberSection.vue'
import ProjectItem from './ProjectItem.vue'

const store = useProjectStore()
const projects = store.details as Record<string, ProjectData>
</script>

<template>
  <CyberSection>
    <div class="relative z-10 flex flex-col">
      <ProjectItem
        v-for="(project, id, index) in projects"
        :key="id"
        :project="project"
        :index="index"
      />
    </div>
  </CyberSection>
</template>
