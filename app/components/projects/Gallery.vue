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

    <!-- Decorative background elements -->
    <div class="absolute top-0 left-0 w-full h-full pointer-events-none opacity-20">
      <div class="absolute top-10 left-10 text-[15vw] font-black text-white/5 select-none uppercase tracking-tighter">
        SOURCE
      </div>
      <div class="absolute bottom-10 right-10 text-[15vw] font-black text-white/5 select-none uppercase tracking-tighter text-right">
        ARCHIVE
      </div>
    </div>
  </CyberSection>
</template>
