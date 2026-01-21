import { onMounted, onUnmounted } from 'vue';
import { useUiStore, type Section } from '~/stores/ui';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export function useSectionTracking(allowedIds?: string[]) {
  const uiStore = useUiStore();
  let triggers: ScrollTrigger[] = [];

  onMounted(() => {
    gsap.registerPlugin(ScrollTrigger);

    // List of sections to track. 
    // IDs must match the DOM elements in the template.
    // Types must match the strings expected by uiStore.setActiveSection.
    const allSections: { id: string; type: Section }[] = [
      { id: 'about', type: 'ABOUT' },
      { id: 'projects', type: 'PROJECTS' },
      { id: 'passions', type: 'PASSIONS' }
    ];

    const sections = allowedIds 
      ? allSections.filter(s => allowedIds.includes(s.id))
      : allSections;

    sections.forEach(({ id, type }) => {
      const element = document.getElementById(id);
      if (element) {
        // 1. Navigation State Tracker
        // Update active section when it occupies the center of the viewport
        const trigger = ScrollTrigger.create({
          trigger: element,
          scroller: '#main-content', // Explicitly define scroller because layout sets defaults later
          start: 'top 40%', // Adjusted to center to avoid early activation
          end: 'bottom 40%',
          refreshPriority: -10, // Calculate AFTER internal pins have expanded the document
          onToggle: (self) => {
            if (self.isActive) {
              uiStore.setActiveSection(type);
            }
          }
        });
        triggers.push(trigger);

        // 2. Hero Visibility Tracker (Performance Optimization)
        // Only for the hero section, we want to know if it's visible at all
        if (id === 'hero') {
            const heroVisTrigger = ScrollTrigger.create({
                trigger: element,
                start: 'top bottom', // Start when top enters from bottom
                end: 'bottom top',   // End when bottom leaves top
                onToggle: (self) => uiStore.setHeroVisible(self.isActive)
            });
            triggers.push(heroVisTrigger);
        }
      }
    });
  });

  onUnmounted(() => {
    triggers.forEach(t => t.kill());
    triggers = [];
  });
}
