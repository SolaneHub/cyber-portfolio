import { defineStore } from 'pinia';
import { ref } from 'vue';

export interface ProjectData {
  name: string;
  description: string;
  year: string;
  role: string;
  color: string;
}

export const useProjectStore = defineStore('project', () => {
  const selectedProject = ref<ProjectData | null>(null);
  const isTransitioning = ref(false);

  // Mock data database - in a real app this might come from an API or config
  const projectsDetails: Record<string, ProjectData> = {
    "PokeMMO Compendium": {
      name: "PokeMMO Compendium",
      description: "A comprehensive guide and database for the PokeMMO community. Features detailed statistics, spawn locations, and breeding calculators.",
      year: "2023",
      role: "Lead Developer",
      color: "#FF6347"
    },
    "AppMe": {
      name: "AppMe",
      description: "A dynamic QR code management platform allowing users to create, track, and update QR codes for various marketing campaigns.",
      year: "2024",
      role: "Full Stack Developer",
      color: "#4682B4"
    },
    "Garaging": {
      name: "Garaging",
      description: "A peer-to-peer marketplace for renting garage spaces. Solves urban parking issues by connecting space owners with drivers.",
      year: "2024",
      role: "Frontend Engineer",
      color: "#32CD32"
    },
    "DDM Solutions": {
      name: "DDM Solutions",
      description: "Corporate website for a digital solutions agency, featuring advanced animations and a custom CMS integration.",
      year: "2025",
      role: "Creative Developer",
      color: "#DA70D6"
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
    isTransitioning.value = false;
    // Delay clearing data to allow exit animation to finish
    setTimeout(() => {
      selectedProject.value = null;
    }, 1000); 
  };

  return {
    selectedProject,
    isTransitioning,
    openProject,
    closeProject
  };
});
