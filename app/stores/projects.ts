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
    },
    "AppMe": {
      name: "AppMe",
      description: "A dynamic QR code management platform allowing users to create, track, and update QR codes for various marketing campaigns.",
      year: "2024",
      role: "Full Stack Developer",
      color: "#4682B4",
      approach: "We leveraged serverless functions to ensure infinite scalability for QR scans and a robust analytics dashboard using real-time stream processing.",
      goals: "Bridging the gap between physical marketing and digital analytics with a seamless, user-friendly interface for non-technical brand managers."
    },
    "Garaging": {
      name: "Garaging",
      description: "A peer-to-peer marketplace for renting garage spaces. Solves urban parking issues by connecting space owners with drivers.",
      year: "2024",
      role: "Frontend Engineer",
      color: "#32CD32",
      approach: "Focused on trust and security through a verified user system and an integrated payment gateway, wrapped in a mobile-first responsive design.",
      goals: "Creating a sustainable solution for urban congestion by optimizing existing, underutilized private parking infrastructure."
    },
    "DDM Solutions": {
      name: "DDM Solutions",
      description: "Corporate website for a digital solutions agency, featuring advanced animations and a custom CMS integration.",
      year: "2025",
      role: "Creative Developer",
      color: "#DA70D6",
      approach: "Used GSAP and WebGL to create a high-impact visual identity that reflects the agency's innovative spirit without compromising on performance or SEO.",
      goals: "Delivering a digital experience that positions the agency at the forefront of the creative technology industry."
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
