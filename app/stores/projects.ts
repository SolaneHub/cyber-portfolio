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
  image: string;
  gallery?: string[];
  websiteUrl?: string;
  githubUrl?: string;
}

export const useProjectStore = defineStore('project', () => {
  const selectedProject = ref<ProjectData | null>(null);
  const isTransitioning = ref(false);

  const projectsDetails: Record<string, ProjectData> = {
    "PokeMMO Compendium": {
      name: "PokeMMO Compendium",
      description: "An ambitious full-stack ecosystem designed and engineered exclusively by me. This platform provides PokéMMO players with high-precision battle analytics, advanced breeding algorithms, and real-time data management. Every architectural layer, from the responsive UI to the high-performance data indexing, was independently developed to deliver a seamless user experience.",
      year: "2025",
      role: "Solo Full Stack Developer",
      color: "#FF6347",
      approach: "Built from scratch with a focus on technical autonomy, implementing complex monster stat indexing and real-time calculation engines without external dependencies.",
      goals: "To provide the most reliable resource for competitive players while maintaining a clean, accessible UI for newcomers to the PokeMMO ecosystem.",
      image: "/images/projects/pokemmo_home.png",
      websiteUrl: "https://solanehub.github.io/PokeMMO-Compendium/",
      githubUrl: "https://github.com/SolaneHub/PokeMMO-Compendium",
      gallery: [
        "/images/projects/pokemmo_pokedex.png",
        "/images/projects/pokemmo_breeding.png",
        "/images/projects/pokemmo_calculator.png",
        "/images/projects/pokemmo_pickup.png",
        "/images/projects/pokemmo_elite.png"
      ]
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
