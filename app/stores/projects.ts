import { defineStore } from "pinia";
import { ref } from "vue";

export interface ProjectData {
  name: string;
  description: string;
  year: string;
  role: string;
  image: string;
  technologies: string[];
  gallery?: string[];
  websiteUrl?: string;
  githubUrl?: string;
}

export const useProjectStore = defineStore("project", () => {
  const selectedProject = ref<ProjectData | null>(null);
  const isTransitioning = ref(false);

  // Marked as raw to avoid deep reactivity overhead since this data is static
  const projectsDetails: Record<string, ProjectData> = {
    "DDM Solutions": {
      name: "DDM Solutions",
      description:
        "Corporate website developed using WordPress and Elementor for DDM Solutions, a company based in Padua. The project focused on creating a clear, professional, and responsive web presence to showcase the company’s services and identity.",
      year: "2025",
      role: "Web Developer",
      image: "/images/projects/ddm_home.png",
      technologies: ["WordPress", "Elementor"],
      websiteUrl: "https://ddmsolutions.it/",
      gallery: [
        "/images/projects/ddm_modulo.png",
        "/images/projects/ddm_stories.png",
        "/images/projects/ddm_faq.png",
      ],
    },
    Garaging: {
      name: "Garaging",
      description:
        "Corporate website developed for Garaging, a startup based in Verona. The project involved improving the Events page by adding date filtering and search functionality, as well as creating a flexible template-based feature that allows clients to choose between different layouts to build their own web pages.",
      year: "2025",
      role: "Web Developer",
      image: "/images/projects/garaging_home.png",
      technologies: ["WordPress", "PHP", "SASS"],
      websiteUrl: "https://garaging.it/",
      gallery: [
        "/images/projects/garaging_host.png",
        "/images/projects/garaging_guest.png",
        "/images/projects/garaging_events.png",
      ],
    },
    AppME: {
      name: "AppME",
      description:
        "Internal web platform developed at MWD for managing and generating QR codes for clients. The project involved both frontend and backend development, including the creation and modification of API endpoints. On the frontend side, I improved the Links page by implementing advanced filtering features such as search by name, filtering by category and tags, and enhanced navigation through pagination and a load-more system to increase the number of visible results.",
      year: "2025",
      role: "Full Stack Developer",
      image: "/images/projects/appme_home.png",
      technologies: ["Vue.js", "Tailwind CSS", "Kotlin", "Spring Boot"],
      gallery: [
        "/images/projects/appme_links.png",
        "/images/projects/appme_links2.png",
        "/images/projects/appme_categories.png",
      ],
    },
    "PokeMMO Compendium": {
      name: "PokeMMO Compendium",
      description:
        "An ambitious full-stack ecosystem designed and engineered exclusively by me. This platform provides PokéMMO players with high-precision battle analytics, advanced breeding algorithms, and real-time data management. Every architectural layer, from the responsive UI to the high-performance data indexing, was independently developed to deliver a seamless user experience.",
      year: "2025",
      role: "Full Stack Developer",
      image: "/images/projects/pokemmo_home.png",
      technologies: ["React.js", "Tailwind CSS", "Firebase"],
      websiteUrl: "https://solanehub.github.io/PokeMMO-Compendium/",
      githubUrl: "https://github.com/SolaneHub/PokeMMO-Compendium",
      gallery: [
        "/images/projects/pokemmo_pokedex.png",
        "/images/projects/pokemmo_breeding.png",
        "/images/projects/pokemmo_calculator.png",
        "/images/projects/pokemmo_pickup.png",
        "/images/projects/pokemmo_elite.png",
      ],
    },
  };

  const openProject = (projectName: string) => {
    // Check if we have details for this project (ignore generic skill bubbles)
    if (projectsDetails[projectName]) {
      selectedProject.value = projectsDetails[projectName];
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
    closeProject,
  };
});
