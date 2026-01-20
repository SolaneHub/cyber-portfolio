import { ref, onMounted, onUnmounted } from 'vue';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

// Reduced set: Only alphanumeric + standard width symbols to minimize layout jitter
const CYBER_CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#%&?';

interface CyberTextOptions {
  trigger?: HTMLElement | null; // Element that triggers the animation
  duration?: number;
  delay?: number;
  scrambleSpeed?: number; // How fast characters change
  revealSpeed?: number;   // How fast the real text is revealed
  autoTrigger?: boolean;  // If true, sets up ScrollTrigger automatically
}

export function useCyberText() {
  
  /**
   * Scramble Text Effect (Matrix/Cyberpunk style)
   * Decodes text from random characters to the final string.
   */
  const scrambleReveal = (
    element: HTMLElement, 
    finalText?: string, 
    options: CyberTextOptions = {}
  ) => {
    if (!element) return;

    const originalText = finalText || element.innerText;
    const chars = CYBER_CHARS;
    const duration = options.duration || 1.5;
    const delay = options.delay || 0;
    
    // Split text into an array for processing
    const textArray = originalText.split('');
    
    // Helper to set text content without destroying child nodes if possible,
    // but for this specific effect, we usually replace the whole text node.
    // We'll assume the element contains *only* text for this effect.
    // Better: Start with random chars respecting spaces
    element.innerText = textArray.map(char => {
      if (char === ' ' || char === '\n' || char === '\t') return char;
      return chars[Math.floor(Math.random() * chars.length)];
    }).join('');
    
    // Initial state: ensure visible
    gsap.set(element, { opacity: 1 });

    // Animation object to tween
    const progress = { value: 0 };

    const tl = gsap.timeline({
      scrollTrigger: options.autoTrigger !== false ? {
        trigger: options.trigger || element,
        start: "top 85%", // Trigger when element is near bottom of viewport
        toggleActions: "play none none reverse", // Replay on scroll back? Maybe just "play none none none"
      } : undefined,
      delay: delay
    });

    tl.to(progress, {
      value: 1,
      duration: duration,
      ease: "power2.out",
      onUpdate: () => {
        const p = progress.value;
        let result = '';
        
        for (let i = 0; i < textArray.length; i++) {
          const originalChar = textArray[i];
          
          // Preserve spaces and special whitespace to maintain word structure
          if (originalChar === ' ' || originalChar === '\n' || originalChar === '\t') {
            result += originalChar;
            continue;
          }

          // If progress is far enough, show the real character
          // We can map progress 0->1 to index 0->length
          const revealThreshold = i / textArray.length;
          
          if (p >= revealThreshold) {
            result += originalChar;
          } else {
            // Otherwise show random char
            result += chars[Math.floor(Math.random() * chars.length)];
          }
        }
        element.innerText = result;
      }
    });

    return tl;
  };

  /**
   * Glitch Text Effect
   * Rapidly shifts text position and visibility
   */
  const glitchReveal = (element: HTMLElement, options: CyberTextOptions = {}) => {
    if (!element) return;

    const tl = gsap.timeline({
      scrollTrigger: options.autoTrigger !== false ? {
        trigger: options.trigger || element,
        start: "top 85%",
      } : undefined,
      delay: options.delay || 0
    });

    // Initial state
    gsap.set(element, { opacity: 0, scale: 0.9 });

    // Glitch sequence
    tl.to(element, { opacity: 1, scale: 1, duration: 0.1 })
      .to(element, { x: -5, skewX: 20, color: '#00f0ff', duration: 0.05 })
      .to(element, { x: 5, skewX: -20, color: '#fcee0a', duration: 0.05 })
      .to(element, { x: 0, skewX: 0, color: 'inherit', duration: 0.05 })
      .to(element, { opacity: 0.5, duration: 0.05 })
      .to(element, { opacity: 1, duration: 0.05 }); // End clean

    return tl;
  };

  /**
   * Scrub Reveal Effect
   * Ties animation progress (blur, y-offset, opacity, skew) directly to scroll position.
   */
  const scrubReveal = (element: HTMLElement, options: CyberTextOptions = {}) => {
    if (!element) return;

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: options.trigger || element,
        start: "top 95%",
        end: "top 60%",
        scrub: 1, // Smooth scrub
      }
    });

    // Initial state: blurred, shifted, and transparent
    gsap.set(element, { 
      opacity: 0, 
      y: 30, 
      filter: 'blur(10px)',
      skewX: -10 
    });

    tl.to(element, {
      opacity: 1,
      y: 0,
      filter: 'blur(0px)',
      skewX: 0,
      duration: 1,
      ease: "none"
    });

    // Add a quick glitch flash at the end of the reveal
    tl.to(element, {
      x: 2,
      skewX: 5,
      duration: 0.1,
      repeat: 3,
      yoyo: true,
      color: '#00f0ff',
      ease: "none"
    }, 0.8);

    return tl;
  };

  /**
   * Typewriter Reveal Effect
   * Simulates code being typed character by character.
   */
  const typewriterReveal = (
    element: HTMLElement,
    finalText?: string,
    options: CyberTextOptions = {}
  ) => {
    if (!element) return;

    // Kill existing typewriter animation on this element if any
    if ((element as any)._cyberTypewriterTl) {
      (element as any)._cyberTypewriterTl.kill();
    }

    const originalText = finalText || (element as any)._originalText || element.innerText;
    // Store original text to restore it on subsequent reveals
    if (!(element as any)._originalText) {
      (element as any)._originalText = originalText;
    }
    
    const duration = options.duration || 1.0;
    const delay = options.delay || 0;
    
    // Initial state: empty or showing a cursor
    element.innerText = '';
    
    // Initial state: ensure visible
    gsap.set(element, { opacity: 1 });
    
    const progress = { value: 0 };
    const textLength = originalText.length;

    const tl = gsap.timeline({
      scrollTrigger: options.autoTrigger !== false ? {
        trigger: options.trigger || element,
        start: "top 90%",
        toggleActions: "play none none none",
      } : undefined,
      delay: delay,
      onComplete: () => {
        (element as any)._cyberTypewriterTl = null;
      }
    });

    tl.to(progress, {
      value: textLength,
      duration: duration,
      ease: "none",
      onUpdate: () => {
        const currentLength = Math.floor(progress.value);
        element.innerText = originalText.slice(0, currentLength) + (currentLength < textLength ? '_' : '');
      }
    });

    // Store reference to kill it later if needed
    (element as any)._cyberTypewriterTl = tl;

    return tl;
  };

  /**
   * Apply a powerful shake and tilt effect to an element
   */
  const applyShake = (element: HTMLElement | string, intensity: number = 5) => {
    const target = typeof element === 'string' ? document.querySelector(element) : element;
    if (!target) return;

    const tl = gsap.timeline();

    tl.to(target, {
      duration: 0.05,
      x: `random(-${intensity * 2}, ${intensity * 2})`,
      y: `random(-${intensity * 2}, ${intensity * 2})`,
      rotation: `random(-${intensity / 2}, ${intensity / 2})`,
      filter: `hue-rotate(${intensity * 10}deg) brightness(${1 + intensity / 10})`,
      repeat: 8,
      yoyo: true,
      ease: "none",
      onComplete: () => {
        gsap.set(target, { x: 0, y: 0, rotation: 0, filter: 'none' });
      }
    });

    // Add a quick color flash if intensity is high
    if (intensity > 5) {
      gsap.fromTo(target, 
        { backgroundColor: 'rgba(255, 0, 60, 0.2)' }, 
        { backgroundColor: 'rgba(0, 0, 0, 0)', duration: 0.4 }
      );
    }
  };

  return {
    scrambleReveal,
    glitchReveal,
    scrubReveal,
    typewriterReveal,
    applyShake
  };
}
