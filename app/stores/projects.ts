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
      description: "The ultimate interactive guide for PokéMMO players. Offering comprehensive battle strategies, advanced breeding and catch rate calculators, and user-specific team management. Built with a mobile-first approach and an advanced local CMS.",
      year: "2025",
      role: "Lead Developer",
      color: "#FF6347",
      approach: "Built with a focus on real-time data accuracy and user-driven feedback. We implemented a high-performance indexing system to handle thousands of concurrent queries on monster stats.",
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
