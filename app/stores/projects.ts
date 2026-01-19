import { defineStore } from 'pinia';
import { ref } from 'vue';

export interface ProjectData {
  name: string;
  description: string;
  year: string;
  role: string;
  color: string;
  approach: string;
  goals: string;
}

export const useProjectStore = defineStore('project', () => {
  const selectedProject = ref<ProjectData | null>(null);
  const isTransitioning = ref(false);

  const projectsDetails: Record<string, ProjectData> = {
    "PokeMMO Compendium": {
      name: "PokeMMO Compendium",
      description: "A comprehensive guide and database for the PokeMMO community. Features detailed statistics, spawn locations, and breeding calculators.",
      year: "2023",
      role: "Lead Developer",
      color: "#FF6347",
      approach: "Built with a focus on real-time data accuracy and user-driven feedback. We implemented a high-performance indexing system to handle thousands of concurrent queries on monster stats.",
      goals: "To provide the most reliable resource for competitive players while maintaining a clean, accessible UI for newcomers to the PokeMMO ecosystem."
    }
  };

  const openProject = (projectName: string, color: string) => {
    // Check if we have details for this project (ignore generic skill bubbles)
    if (projectsDetails[projectName]) {
      selectedProject.value = { ...projectsDetails[projectName], color };
      isTransitioning.value = true;
    } else {
        // Fallback for skills or other bubbles if we want to show something generic or nothing
        console.log("Clicked generic bubble:", projectName);
    }
  };

  const closeProject = () => {
    selectedProject.value = null;
    isTransitioning.value = false;
  };

  return {
    selectedProject,
    isTransitioning,
    details: projectsDetails,
    openProject,
    closeProject
  };
});
