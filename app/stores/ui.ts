import { defineStore } from 'pinia';
import { ref } from 'vue';

export type AppPhase = 'HACKING' | 'SIVA_LOGO' | 'HOME';
export type Section = 'HERO' | 'ABOUT' | 'PROJECTS' | 'PASSIONS' | 'FOOTER';

export const useUiStore = defineStore('ui', () => {
  // Initial state is HACKING
  const currentPhase = ref<AppPhase>('HACKING');
  const activeSection = ref<Section>('HERO');
  const isHeroVisible = ref(true);
  const isHovering = ref(false);
  
  // Helpers to check state easily in templates
  const isHacking = () => currentPhase.value === 'HACKING';
  const isSivaLogo = () => currentPhase.value === 'SIVA_LOGO';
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

  const advanceToLogo = () => {
    currentPhase.value = 'SIVA_LOGO';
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
    isSivaLogo,
    isHome,
    setPhase,
    setActiveSection,
    setHeroVisible,
    setIsHovering,
    advanceToLogo,
    advanceToHome
  };
});
