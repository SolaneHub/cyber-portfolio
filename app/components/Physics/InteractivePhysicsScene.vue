<template>
  <div
    ref="sceneRef"
    class="w-full h-full absolute inset-0 bg-transparent overflow-hidden"
    style="pointer-events: auto;"
  >
    <!-- LCP Optimization: Static Placeholder -->
    <div 
      v-if="!isCanvasReady" 
      class="absolute inset-0 flex flex-col items-center justify-center pointer-events-none z-10"
      style="padding-bottom: 5vh;" 
    >
        <h1 class="text-white font-black leading-tight text-center" :style="{ fontSize: placeholderFontSize, fontFamily: 'Inter, sans-serif' }">
            <div class="opacity-90" style="text-shadow: 0 0 10px rgba(0,0,0,0.5);">FULL STACK</div>
            <div class="opacity-90" style="text-shadow: 0 0 10px rgba(0,0,0,0.5);">DEVELOPER</div>
        </h1>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted, reactive, watch } from 'vue';
import Matter from 'matter-js';
import { useUiStore } from '~/stores/uiStore';

const uiStore = useUiStore();
const sceneRef = ref<HTMLDivElement | null>(null);
const isCanvasReady = ref(false);
const placeholderFontSize = ref('clamp(40px, 10vw, 160px)');

const matterInstances = reactive<{
  engine: Matter.Engine | null;
  runner: Matter.Runner | null;
  render: Matter.Render | null;
  mouse: Matter.Mouse | null;
  mouseConstraint: Matter.MouseConstraint | null;
}>({
  engine: null,
  runner: null,
  render: null,
  mouse: null,
  mouseConstraint: null,
});

let handleResize: () => void;
let currentFontStyle = '900 60px "Inter", sans-serif'; 
let currentWidth = 1000;
let currentHeight = 800;

// Coding Background Data
interface CodeParticle {
  x: number;
  y: number;
  text: string;
  speed: number;
  opacity: number;
  size: number;
}
const codeParticles: CodeParticle[] = [];
const codeSymbols = [
  // Generic / JS
  'const', 'let', 'var', 'function', '=>', '{}', '[]', '<>', '0', '1', 'if', 'else', 'return', ';', '//', 'import', 'export', 'async', 'await', 'try', 'catch',
  // React
  'useState', 'useEffect', 'useContext', 'useMemo', 'useRef', '<Component />', 'props', 'JSX', 'className',
  // Vue
  'v-if', 'v-for', 'v-model', 'setup', 'ref', 'reactive', 'defineProps', 'defineEmits', '<template>', '<script setup>', 'computed', 'onMounted',
  // Angular
  '@Component', '@Injectable', 'ngOnInit', 'ngOnDestroy', 'Observable', 'subscribe', 'pipe', '[property]', '(event)',
  // C / C++
  '#include', 'int main()', 'printf', 'scanf', 'char*', 'void*', 'struct', 'std::cout', '&ptr', 'NULL',
  // Java
  'public static void main', 'System.out.println', '@Override', 'interface', 'extends', 'implements', 'throws Exception', 'new Class()',
  // Kotlin
  'val', 'var', 'fun', 'suspend', 'data class', 'when', 'companion object', '?.let', '!!', 'inner class',
  // PHP
  '$this->', 'foreach', 'echo', '<?php', 'namespace', 'public function', 'array_push', 'die()', '$_GET', '$_POST'
];

onMounted(() => {
  if (!sceneRef.value) return;

  const element = sceneRef.value;
  currentWidth = element.offsetWidth;
  currentHeight = element.offsetHeight;

  // Engine setup
  const engine = Matter.Engine.create();
  // PERFORMANCE: Reduce position iterations for better FPS
  engine.positionIterations = 4; // Default is 6
  engine.velocityIterations = 2; // Default is 4
  
  matterInstances.engine = engine;
  const world = engine.world;

  // Runner setup
  const runner = Matter.Runner.create();
  matterInstances.runner = runner;
  Matter.Runner.run(runner, engine);

  // Renderer setup
  const render = Matter.Render.create({
    element: element,
    engine: engine,
    options: {
      width: currentWidth,
      height: currentHeight,
      background: 'transparent',
      wireframes: false,
      pixelRatio: 1, // PERFORMANCE: Force 1x pixel ratio for maximum frame rate
    },
  });
  matterInstances.render = render;
  Matter.Render.run(render);

  // --- Initialize Code Particles ---
  // PERFORMANCE: Low density for smooth FPS (width / 30)
  const particleCount = Math.floor(currentWidth / 30); 
  for (let i = 0; i < particleCount; i++) {
    codeParticles.push({
      x: Math.random() * currentWidth,
      y: Math.random() * currentHeight,
      text: codeSymbols[Math.floor(Math.random() * codeSymbols.length)]!,
      speed: 2 + Math.random() * 4,
      opacity: 0.4 + Math.random() * 0.5, // Brighter opacity since glow is gone
      size: 10 + Math.random() * 14
    });
  }

  // --- Boundaries (Walls & Ground) ---
  let wallThickness = 60;
  
  // Helper to update font based on width
  const updateMetrics = (w: number) => {
    // Mobile-first optimization: thinner walls on small screens
    wallThickness = w < 768 ? 20 : 60;

    // "FULL STACK" is ~10 chars. Ensure it fits within safe width.
    const safeW = w - (wallThickness * 2) - 20; // 20px padding
    const maxFontByWidth = safeW / 6.5; // Approximation for "Inter" 900
    
    const fontSize = Math.min(maxFontByWidth, 160);
    currentFontStyle = `900 ${fontSize}px "Inter", sans-serif`;
    placeholderFontSize.value = `${fontSize}px`;
    return fontSize;
  };
  const initialFontSize = updateMetrics(currentWidth);

  // --- Background Rendering (Code Rain) & Custom Text Rendering ---
  let frameCount = 0;
  const hoveredBodyIds = new Set<number>();
  
  const onAfterRender = () => {
    frameCount++;
    
    // Safety check: if we are not in Home phase, we shouldn't even be here normally, but just in case
    if (!uiStore.isHome()) return;

    if (!isCanvasReady.value && frameCount > 5) {
      isCanvasReady.value = true;
    }

    if (!matterInstances.render) return;
    const ctx = matterInstances.render.context;
    
    // --- 1. Draw Code Rain (Background) ---
    ctx.globalCompositeOperation = 'destination-over';
    ctx.textAlign = 'center';

    codeParticles.forEach(p => {
      // Update
      p.y += p.speed; 
      if (p.y > currentHeight) {
        p.y = -20;
        p.x = Math.random() * currentWidth;
        p.text = codeSymbols[Math.floor(Math.random() * codeSymbols.length)]!;
      }

      // Draw
      ctx.globalAlpha = p.opacity;
      ctx.fillStyle = '#00ff41'; 
      ctx.font = `${p.size}px "JetBrains Mono", monospace`; 

      ctx.fillText(p.text, p.x, p.y);
    });

    // Reset shadow after loop
    ctx.shadowBlur = 0;
    ctx.globalAlpha = 1;
    ctx.globalCompositeOperation = 'source-over';


    // --- 2. Draw Interactive Text (Foreground) ---
    const bodies = Matter.Composite.allBodies(engine.world);

    // Mouse Interaction: Toggle solid/empty on hover
    if (matterInstances.mouse) {
      const mousePosition = matterInstances.mouse.position;
      const textBodies = bodies.filter(b => b.label === 'TextChar');
      const queries = Matter.Query.point(textBodies, mousePosition);

      queries.forEach(body => {
        if (!hoveredBodyIds.has(body.id)) {
          hoveredBodyIds.add(body.id);
          const charBody = body as any;
          charBody.isSolid = !charBody.isSolid;
          body.isSensor = !charBody.isSolid;
        }
      });

      for (const id of hoveredBodyIds) {
        if (!queries.some(b => b.id === id)) {
          hoveredBodyIds.delete(id);
        }
      }
    }
    
    ctx.font = currentFontStyle;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.lineWidth = 2;

    bodies.forEach(body => {
      if (body.label === 'TextChar') {
        const char = (body as any).char;
        const isSolid = (body as any).isSolid;

        // PERFORMANCE: Reduce glitch probability significantly
        const isGlitch = Math.random() < 0.005; // 0.5% chance
        
        const offsetX = isGlitch ? (Math.random() - 0.5) * 10 : 0;
        const offsetY = isGlitch ? (Math.random() - 0.5) * 5 : 0;
        
        const x = body.position.x + offsetX;
        const y = body.position.y + offsetY;

        if (isSolid) {
          ctx.fillStyle = isGlitch ? '#ff003c' : 'rgba(255, 255, 255, 0.9)'; 
          
          // Only apply shadow if glitching
          if (isGlitch) {
             ctx.shadowColor = '#00f0ff'; 
             ctx.shadowBlur = 10;
          } else {
             ctx.shadowBlur = 0; 
          }

          ctx.fillText(char, x, y);
          
          if (isGlitch) ctx.shadowBlur = 0;

        } else {
           ctx.strokeStyle = isGlitch ? '#00f0ff' : 'rgba(255, 255, 255, 0.5)';
           ctx.strokeText(char, x, y);
        }
      } 
    });
  };

  Matter.Events.on(render, 'afterRender', onAfterRender);

  // --- OPTIMIZATION: Watch Active Section to Pause/Resume Engine ---
  // When user scrolls away from HERO, we stop the physics engine entirely.
  // This frees up massive resources for the rest of the page.
  watch(() => uiStore.isHeroVisible, (isVisible) => {
    if (!matterInstances.runner || !matterInstances.engine || !matterInstances.render) return;

    if (isVisible) {
      if (!matterInstances.runner.enabled) {
        matterInstances.runner.enabled = true;
        Matter.Runner.run(matterInstances.runner, matterInstances.engine);
        Matter.Render.run(matterInstances.render);
      }
    } else {
      if (matterInstances.runner.enabled) {
        matterInstances.runner.enabled = false;
        Matter.Runner.stop(matterInstances.runner);
        Matter.Render.stop(matterInstances.render);
      }
    }
  });
  
  const createWall = (x: number, y: number, w: number, h: number, label: string) => {
    return Matter.Bodies.rectangle(x, y, w, h, {
      isStatic: true,
      label: label,
      render: { visible: false }
    });
  };

  const ground = createWall(currentWidth / 2, currentHeight + wallThickness / 2, currentWidth * 2, wallThickness, 'Ground');
  const leftWall = createWall(0 - wallThickness / 2, currentHeight / 2, wallThickness, currentHeight * 2, 'LeftWall');
  const rightWall = createWall(currentWidth + wallThickness / 2, currentHeight / 2, wallThickness, currentHeight * 2, 'RightWall');

  Matter.World.add(world, [ground, leftWall, rightWall]);

  // --- Interactive Text: VERONICA DEVELOPER ---
  // Use the calculated safe font size
  const fontSize = initialFontSize; 
  const fontStyle = currentFontStyle;
  
  const createTextLine = (text: string, y: number) => {
    const ctx = render.context;
    ctx.font = fontStyle;
    
    const totalWidth = ctx.measureText(text).width;
    const startX = (currentWidth - totalWidth) / 2;
    let currentX = startX;

    const bodies = [];
    for (let i = 0; i < text.length; i++) {
      const char = text[i]!;
      const metrics = ctx.measureText(char);
      const charWidth = metrics.width;
      const charHeight = fontSize * 0.85;

      const isSolid = Math.random() > 0.4;

      const body = Matter.Bodies.rectangle(
        currentX + charWidth / 2,
        y,
        charWidth,
        charHeight,
        {
          isStatic: true,
          isSensor: !isSolid,
          label: `TextChar`,
          render: { visible: false } 
        }
      );
      
      (body as any).char = char;
      (body as any).isSolid = isSolid; 
      
      bodies.push(body);
      currentX += charWidth;
    }
    return bodies;
  };

  const line1Y = currentHeight * 0.35;
  const line2Y = currentHeight * 0.35 + fontSize * 1.1;

  const textBodies1 = createTextLine("FULL STACK", line1Y);
  const textBodies2 = createTextLine("DEVELOPER", line2Y);

  Matter.World.add(world, [...textBodies1, ...textBodies2]);

  // --- Crumbs Effect ---
  const createCrumbs = (x: number, y: number, w: number, h: number) => {
    // PERFORMANCE: Limit crumbs to prevent explosion of bodies
    const particleCount = 8; // Reduced from 16
    const particles: Matter.Body[] = [];
    
    for (let i = 0; i < particleCount; i++) {
      const px = x + (Math.random() - 0.5) * w;
      const py = y + (Math.random() - 0.5) * h;
      const size = Math.random() * 3 + 2;
      
      const particle = Matter.Bodies.rectangle(px, py, size, size, {
        label: 'Crumb',
        friction: 0.5,
        restitution: 0.2,
        render: {
          fillStyle: 'rgba(255, 255, 255, 0.8)',
          visible: true
        }
      });
      
      Matter.Body.setVelocity(particle, { 
        x: (Math.random() - 0.5) * 12, 
        y: (Math.random() - 0.5) * 12 
      });
      
      particles.push(particle);
    }
    
    Matter.World.add(world, particles);

    setTimeout(() => {
      if (matterInstances.engine) {
        Matter.World.remove(matterInstances.engine.world, particles);
      }
    }, 3000); // Reduce lifetime
  };

  // --- Collision Handling ---
  const handleCollision = (event: Matter.IEventCollision<Matter.Engine>) => {
    // REMOVED: Collision-based breaking to prevent chain reactions.
    // Only direct user interaction (click) should break the letters.
  };
  Matter.Events.on(engine, 'collisionStart', handleCollision);

  // --- Interaction (Grab and Drag only) ---
  const mouse = Matter.Mouse.create(render.canvas);
  const mouseConstraint = Matter.MouseConstraint.create(engine, {
    mouse: mouse,
    constraint: {
      stiffness: 0.2,
      render: { visible: false }
    }
  });

  matterInstances.mouse = mouse;
  matterInstances.mouseConstraint = mouseConstraint;
  Matter.World.add(world, mouseConstraint);
  render.mouse = mouse;

  // --- Interaction: Click to Break ---
  Matter.Events.on(mouseConstraint, 'mousedown', (event) => {
    const mousePosition = event.mouse.position;
    const allBodies = Matter.Composite.allBodies(engine.world);
    const clickedBodies = Matter.Query.point(allBodies, mousePosition);

    clickedBodies.forEach(body => {
      if (body.label === 'TextChar') {
        const w = body.bounds.max.x - body.bounds.min.x;
        const h = body.bounds.max.y - body.bounds.min.y;
        createCrumbs(body.position.x, body.position.y, w, h);
        Matter.World.remove(engine.world, body);
      }
    });
  });

  /* Resize Handling */

    handleResize = () => {

      if (!matterInstances.render || !sceneRef.value) return;

  

      const newWidth = sceneRef.value.offsetWidth;

      const newHeight = sceneRef.value.offsetHeight;

  

      currentWidth = newWidth;

      currentHeight = newHeight;

      updateMetrics(newWidth);

  

      matterInstances.render.canvas.width = newWidth;

      matterInstances.render.canvas.height = newHeight;

      matterInstances.render.options.width = newWidth;

      matterInstances.render.options.height = newHeight;

  

      const bodies = Matter.Composite.allBodies(world);

      const ground = bodies.find(b => b.label === 'Ground');

      const rightWall = bodies.find(b => b.label === 'RightWall');

      const leftWall = bodies.find(b => b.label === 'LeftWall');

  

      if (ground) Matter.Body.setPosition(ground, { x: newWidth / 2, y: newHeight + wallThickness / 2 });

      if (rightWall) Matter.Body.setPosition(rightWall, { x: newWidth + wallThickness / 2, y: newHeight / 2 });

      if (leftWall) Matter.Body.setPosition(leftWall, { x: 0 - wallThickness / 2, y: newHeight / 2 });

    };

    window.addEventListener('resize', handleResize);

  

    // Store handlers for cleanup

    (matterInstances as any).onCollisionStart = handleCollision;

  });

  

  onUnmounted(() => {

    window.removeEventListener('resize', handleResize);

    

    if (matterInstances.mouse) Matter.Mouse.clearSourceEvents(matterInstances.mouse);

    if (matterInstances.runner) Matter.Runner.stop(matterInstances.runner);

    

    if (matterInstances.render) {

      Matter.Render.stop(matterInstances.render);

      // Use any casting if we want to clear all, or better: just let it be destroyed

      // Matter.Events.off(matterInstances.render); // This was causing errors

      if (matterInstances.render.canvas) matterInstances.render.canvas.remove();

    }

  

    if (matterInstances.engine) {

      // Correctly remove specific listeners or cast to any

      (Matter.Events as any).off(matterInstances.engine);

      Matter.World.clear(matterInstances.engine.world, false);

      Matter.Engine.clear(matterInstances.engine);

    }

  

    codeParticles.length = 0;

  });

  </script>

  

  <style scoped>

  

  canvas {

  

    display: block;

  

    width: 100% !important;

  

    height: 100% !important;

  

    position: absolute;

  

    top: 0;

  

    left: 0;

  

  }

  

  </style>

  