import { defineStore } from 'pinia';
import { ref } from 'vue';

export type AppPhase = 'HACKING' | 'HOME';
export type Section = 'HERO' | 'ABOUT' | 'PROJECTS' | 'SKILLS' | 'CONTACT' | 'PASSIONS' | 'FOOTER';

export const useUiStore = defineStore('ui', () => {
  // Initial state is HACKING
  const currentPhase = ref<AppPhase>('HACKING');
  const activeSection = ref<Section>('ABOUT');
  const isHeroVisible = ref(true);
  const isHovering = ref(false);
  
  // Helpers to check state easily in templates
  const isHacking = () => currentPhase.value === 'HACKING';
  const isHome = () => currentPhase.value === 'HOME';

  const setPhase = (phase: AppPhase) => {
    currentPhase.value = phase;
  };

  const setActiveSection = (section: Section) => {
    activeSection.value = section;
  };

  const setHeroVisible = (visible: boolean) => {
    isHeroVisible.value = visible;
  };

  const setIsHovering = (hovering: boolean) => {
    isHovering.value = hovering;
  };

  const advanceToHome = () => {
    currentPhase.value = 'HOME';
  };

  return {
    currentPhase,
    activeSection,
    isHeroVisible,
    isHovering,
    isHacking,
    isHome,
    setPhase,
    setActiveSection,
    setHeroVisible,
    setIsHovering,
    advanceToHome
  };
});
