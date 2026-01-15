import { defineStore } from 'pinia';
import { ref } from 'vue';

export type AppPhase = 'HACKING' | 'SIVA_LOGO' | 'HOME';

export const useUiStore = defineStore('ui', () => {
  // Initial state is HACKING
  const currentPhase = ref<AppPhase>('HACKING');
  
  // Helpers to check state easily in templates
  const isHacking = () => currentPhase.value === 'HACKING';
  const isSivaLogo = () => currentPhase.value === 'SIVA_LOGO';
  const isHome = () => currentPhase.value === 'HOME';

  const setPhase = (phase: AppPhase) => {
    currentPhase.value = phase;
  };

  const advanceToLogo = () => {
    currentPhase.value = 'SIVA_LOGO';
  };

  const advanceToHome = () => {
    currentPhase.value = 'HOME';
  };

  return {
    currentPhase,
    isHacking,
    isSivaLogo,
    isHome,
    setPhase,
    advanceToLogo,
    advanceToHome
  };
});
