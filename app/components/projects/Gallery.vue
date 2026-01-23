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
    <div class="pointer-events-none absolute left-0 top-0 size-full opacity-20">
      <div class="absolute left-10 top-10 select-none text-[15vw] font-black uppercase tracking-tighter text-white/5">
        SOURCE
      </div>
      <div class="absolute bottom-10 right-10 select-none text-right text-[15vw] font-black uppercase tracking-tighter text-white/5">
        ARCHIVE
      </div>
    </div>
  </CyberSection>
</template>
