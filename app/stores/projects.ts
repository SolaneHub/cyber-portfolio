import { defineStore } from 'pinia';
import { ref, markRaw } from 'vue';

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

  // Marked as raw to avoid deep reactivity overhead since this data is static
  const projectsDetails: Record<string, ProjectData> = markRaw({
    "DDM Solutions": {
      name: "DDM Solutions",
      description: "An enterprise-grade platform focused on digital data management and strategic workflow optimization. DDM Solutions provides businesses with the tools needed to analyze, manage, and visualize large datasets effectively.",
      year: "2023",
      role: "Solo Full Stack Developer",
      color: "#00FF41",
      approach: "Leveraged advanced data visualization libraries and a microservices architecture to ensure scalability and real-time processing of enterprise data.",
      goals: "To transform raw data into actionable insights through a clean, data-driven dashboard experience.",
      image: "/images/projects/pokemmo_home.png", // Placeholder image
      websiteUrl: "https://ddm-solutions.example.com",
      githubUrl: "https://github.com/your-username/ddm-solutions",
      gallery: [
        "/images/projects/pokemmo_home.png",
        "/images/projects/pokemmo_home.png",
        "/images/projects/pokemmo_home.png",
        "/images/projects/pokemmo_home.png",
        "/images/projects/pokemmo_home.png"
      ]
    },
    "Garaging": {
      name: "Garaging",
      description: "A comprehensive management system for automotive enthusiasts and professionals. Garaging offers real-time tracking of vehicle maintenance, inventory, and service scheduling within a sleek, modern interface.",
      year: "2024",
      role: "Solo Full Stack Developer",
      color: "#FF003C",
      approach: "Implemented a robust relational database structure to handle complex vehicle history and maintenance logs with instant retrieval capabilities.",
      goals: "To simplify garage management through automation and provide users with a centralized hub for all automotive data.",
      image: "/images/projects/pokemmo_home.png", // Placeholder image
      websiteUrl: "https://garaging.example.com",
      githubUrl: "https://github.com/your-username/garaging",
      gallery: [
        "/images/projects/pokemmo_home.png",
        "/images/projects/pokemmo_home.png",
        "/images/projects/pokemmo_home.png",
        "/images/projects/pokemmo_home.png",
        "/images/projects/pokemmo_home.png"
      ]
    },
    "AppME": {
      name: "AppME",
      description: "A specialized mobile solution designed to streamline personalized user experiences. Built with a focus on performance and intuitive UI/UX, AppME bridges the gap between complex backend data and elegant mobile interaction.",
      year: "2024",
      role: "Solo Full Stack Developer",
      color: "#00F0FF",
      approach: "Focused on a 'mobile-first' architecture using cross-platform technologies to ensure consistency and high performance across all devices.",
      goals: "To deliver a highly scalable mobile application that prioritizes user engagement through advanced interactive elements.",
      image: "/images/projects/pokemmo_home.png", // Placeholder image
      websiteUrl: "https://appme.example.com",
      githubUrl: "https://github.com/your-username/appme",
      gallery: [
        "/images/projects/pokemmo_home.png",
        "/images/projects/pokemmo_home.png",
        "/images/projects/pokemmo_home.png",
        "/images/projects/pokemmo_home.png",
        "/images/projects/pokemmo_home.png"
      ]
    },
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
  });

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
