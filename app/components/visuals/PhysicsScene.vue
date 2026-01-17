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
      <h1 class="text-white font-black leading-tight text-center cursor-pointer pointer-events-auto" :style="{ fontSize: placeholderFontSize, fontFamily: 'Inter, sans-serif' }">
        <div class="opacity-90" style="text-shadow: 0 0 10px rgba(0,0,0,0.5);">FULL STACK</div>
        <div class="opacity-90" style="text-shadow: 0 0 10px rgba(0,0,0,0.5);">DEVELOPER</div>
      </h1>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted, reactive, watch } from 'vue';
import Matter from 'matter-js';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useUiStore } from '~/stores/ui';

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
let resizeTimeout: ReturnType<typeof setTimeout> | null = null;
let currentFontStyle = '900 60px "Inter", sans-serif'; 
let currentWidth = 1000;
let currentHeight = 800;
let wallThickness = 60;
let textBodies: TextBody[] = [];
let activeParticles: Matter.Body[] = [];
const MAX_PARTICLES = 64;

interface TextBody extends Matter.Body {
  char: string;
  isSolid: boolean;
}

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
  'const', 'let', 'var', 'function', '=>', '{}', '[]', '<>', '0', '1', 'if', 'else', 'return', ';', '//', 'import', 'export', 'async', 'await', 'try', 'catch',
  'useState', 'useEffect', 'useContext', 'useMemo', 'useRef', '<Component />', 'props', 'JSX', 'className',
  'v-if', 'v-for', 'v-model', 'setup', 'ref', 'reactive', 'defineProps', 'defineEmits', '<template>', '<script setup>', 'computed', 'onMounted',
  '@Component', '@Injectable', 'ngOnInit', 'ngOnDestroy', 'Observable', 'subscribe', 'pipe', '[property]', '(event)',
  '#include', 'int main()', 'printf', 'scanf', 'char*', 'void*', 'struct', 'std::cout', '&ptr', 'NULL',
  'public static void main', 'System.out.println', '@Override', 'interface', 'extends', 'implements', 'throws Exception', 'new Class()',
  'val', 'var', 'fun', 'suspend', 'data class', 'when', 'companion object', '?.let', '!!', 'inner class',
  '$this->', 'foreach', 'echo', '<?php', 'namespace', 'public function', 'array_push', 'die()', '$_GET', '$_POST'
];

onMounted(() => {
  if (!sceneRef.value) return;
  
  gsap.registerPlugin(ScrollTrigger);

  const element = sceneRef.value;
  currentWidth = element.offsetWidth;
  currentHeight = element.offsetHeight;

  const engine = Matter.Engine.create();
  engine.positionIterations = 4;
  engine.velocityIterations = 2;
  
  matterInstances.engine = engine;
  const world = engine.world;

  const runner = Matter.Runner.create();
  matterInstances.runner = runner;
  Matter.Runner.run(runner, engine);

  const render = Matter.Render.create({
    element: element,
    engine: engine,
    options: {
      width: currentWidth,
      height: currentHeight,
      background: 'transparent',
      wireframes: false,
      pixelRatio: 1,
    },
  });
  matterInstances.render = render;
  Matter.Render.run(render);

  const updateMetrics = (w: number) => {
    wallThickness = w < 768 ? 20 : 60;
    const horizontalPadding = w < 768 ? 40 : 100;
    const safeW = w - (wallThickness * 2) - horizontalPadding; 
    const maxFontByWidth = safeW / 6.2;
    const fontSize = Math.max(28, Math.min(maxFontByWidth, 160));
    
    currentFontStyle = `900 ${fontSize}px "Inter", sans-serif`;
    placeholderFontSize.value = `${fontSize}px`;
    return fontSize;
  };

  const createTextLine = (text: string, y: number, fontSize: number, fontStyle: string) => {
    if (!matterInstances.render) return [];
    const ctx = matterInstances.render.context;
    ctx.font = fontStyle;
    
    const totalWidth = ctx.measureText(text).width;
    const startX = (currentWidth - totalWidth) / 2;
    let currentX = startX;

    const lineBodies = [];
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
          label: 'TextChar',
          render: { visible: false } 
        }
      ) as TextBody;
      
      body.char = char;
      body.isSolid = isSolid; 
      
      lineBodies.push(body);
      currentX += charWidth;
    }
    return lineBodies;
  };

  const refreshText = () => {
    if (!matterInstances.engine) return;
    const world = matterInstances.engine.world;
    
    // Efficient cleanup
    if (textBodies.length > 0) {
      Matter.World.remove(world, textBodies);
      textBodies = [];
    }

    const fontSize = updateMetrics(currentWidth);
    const fontStyle = currentFontStyle;
    
    const line1Y = currentHeight * 0.35;
    const line2Y = currentHeight * 0.35 + fontSize * 1.1;

    const l1 = createTextLine("FULL STACK", line1Y, fontSize, fontStyle);
    const l2 = createTextLine("DEVELOPER", line2Y, fontSize, fontStyle);

    textBodies = [...l1, ...l2];
    Matter.World.add(world, textBodies);
  };

  const particleCount = Math.floor(currentWidth / 30); 
  for (let i = 0; i < particleCount; i++) {
    codeParticles.push({
      x: Math.random() * currentWidth,
      y: Math.random() * currentHeight,
      text: codeSymbols[Math.floor(Math.random() * codeSymbols.length)]!,
      speed: 2 + Math.random() * 4,
      opacity: 0.4 + Math.random() * 0.5,
      size: 10 + Math.random() * 14
    });
  }

  updateMetrics(currentWidth);
  const ground = Matter.Bodies.rectangle(currentWidth / 2, currentHeight + wallThickness / 2, currentWidth * 2, wallThickness, { isStatic: true, label: 'Ground', render: { visible: false } });
  const leftWall = Matter.Bodies.rectangle(0 - wallThickness / 2, currentHeight / 2, wallThickness, currentHeight * 2, { isStatic: true, label: 'LeftWall', render: { visible: false } });
  const rightWall = Matter.Bodies.rectangle(currentWidth + wallThickness / 2, currentHeight / 2, wallThickness, currentHeight * 2, { isStatic: true, label: 'RightWall', render: { visible: false } });

  Matter.World.add(world, [ground, leftWall, rightWall]);
  refreshText();

  // Detach Effect on Scroll
  ScrollTrigger.create({
    trigger: element,
    start: "top top",
    onUpdate: (self) => {
      if (self.progress > 0.01 && textBodies.length > 0) {
        textBodies.forEach(body => {
          if (body.isStatic) {
            Matter.Body.setStatic(body, false);
            // Push them a bit upwards and add random rotation
            Matter.Body.setAngularVelocity(body, (Math.random() - 0.5) * 0.15);
            Matter.Body.applyForce(body, body.position, {
              x: (Math.random() - 0.5) * 0.01,
              y: -0.02 - Math.random() * 0.03
            });
          }
        });
      }
      
      // Release floor so letters fall away
      if (self.progress > 0.05) {
        const bodies = Matter.Composite.allBodies(world);
        const g = bodies.find(b => b.label === 'Ground');
        if (g && !g.isSensor) g.isSensor = true;
      } else if (self.progress <= 0.05) {
        // Optional: restore ground if scrolling back up quickly? 
        // But refreshText() might be safer if we want a full reset.
      }
    }
  });

  let frameCount = 0;
  const hoveredBodyIds = new Set<number>();
  
  const onAfterRender = () => {
    frameCount++;
    if (!uiStore.isHome()) return;
    if (!isCanvasReady.value && frameCount > 5) isCanvasReady.value = true;
    if (!matterInstances.render) return;

    const ctx = matterInstances.render.context;
    ctx.globalCompositeOperation = 'destination-over';
    ctx.textAlign = 'center';

    codeParticles.forEach(p => {
      p.y += p.speed; 
      if (p.y > currentHeight) {
        p.y = -20;
        p.x = Math.random() * currentWidth;
        p.text = codeSymbols[Math.floor(Math.random() * codeSymbols.length)]!;
      }
      ctx.globalAlpha = p.opacity;
      ctx.fillStyle = '#00ff41'; 
      ctx.font = `${p.size}px "JetBrains Mono", monospace`; 
      ctx.fillText(p.text, p.x, p.y);
    });

    ctx.globalAlpha = 1;
    ctx.globalCompositeOperation = 'source-over';

    if (matterInstances.mouse) {
      const mousePosition = matterInstances.mouse.position;
      const queries = Matter.Query.point(textBodies, mousePosition);
      
      // Update global hover state for custom cursor
      uiStore.setIsHovering(queries.length > 0);

      queries.forEach(body => {
        if (!hoveredBodyIds.has(body.id)) {
          hoveredBodyIds.add(body.id);
          const charBody = body as TextBody;
          charBody.isSolid = !charBody.isSolid;
          body.isSensor = !charBody.isSolid;
        }
      });
      for (const id of hoveredBodyIds) {
        if (!queries.some(b => b.id === id)) hoveredBodyIds.delete(id);
      }
    }
    
    ctx.font = currentFontStyle;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.lineWidth = 2;

    for (let i = 0; i < textBodies.length; i++) {
        const body = textBodies[i]!;
        const char = body.char;
        const isSolid = body.isSolid;
        const isGlitch = Math.random() < 0.005;
        const x = body.position.x + (isGlitch ? (Math.random() - 0.5) * 10 : 0);
        const y = body.position.y + (isGlitch ? (Math.random() - 0.5) * 5 : 0);

        if (isSolid) {
          ctx.fillStyle = isGlitch ? '#ff003c' : 'rgba(255, 255, 255, 0.9)'; 
          if (isGlitch) { ctx.shadowColor = '#00f0ff'; ctx.shadowBlur = 10; }
          ctx.fillText(char, x, y);
          ctx.shadowBlur = 0;
        } else {
          ctx.strokeStyle = isGlitch ? '#00f0ff' : 'rgba(255, 255, 255, 0.5)';
          ctx.strokeText(char, x, y);
        }
    }
  };

  Matter.Events.on(render, 'afterRender', onAfterRender);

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

  const mouse = Matter.Mouse.create(render.canvas);
  const mouseConstraint = Matter.MouseConstraint.create(engine, {
    mouse: mouse,
    constraint: { stiffness: 0.2, render: { visible: false } }
  });
  matterInstances.mouse = mouse;
  matterInstances.mouseConstraint = mouseConstraint;
  Matter.World.add(world, mouseConstraint);
  render.mouse = mouse;

  Matter.Events.on(mouseConstraint, 'mousedown', () => {
    if (!matterInstances.mouse) return;
    const world = matterInstances.engine?.world;
    if (!world) return;
    const clickedBodies = Matter.Query.point(textBodies, matterInstances.mouse.position);
    clickedBodies.forEach(body => {
        const textBody = body as TextBody;
        const w = textBody.bounds.max.x - textBody.bounds.min.x;
        const h = textBody.bounds.max.y - textBody.bounds.min.y;
        const particleCount = 6;
        const particles: Matter.Body[] = [];
        for (let i = 0; i < particleCount; i++) {
          const p = Matter.Bodies.rectangle(textBody.position.x + (Math.random() - 0.5) * w, textBody.position.y + (Math.random() - 0.5) * h, Math.random() * 3 + 2, Math.random() * 3 + 2, { friction: 0.5, restitution: 0.2, render: { fillStyle: 'rgba(255, 255, 255, 0.8)' } });
          Matter.Body.setVelocity(p, { x: (Math.random() - 0.5) * 12, y: (Math.random() - 0.5) * 12 });
          particles.push(p);
        }
        
        // Particle limit management
        activeParticles.push(...particles);
        if (activeParticles.length > MAX_PARTICLES) {
          const toRemove = activeParticles.splice(0, activeParticles.length - MAX_PARTICLES);
          Matter.World.remove(world, toRemove);
        }

        Matter.World.add(world, particles);
        Matter.World.remove(world, textBody);
        textBodies = textBodies.filter(b => b.id !== textBody.id);
        
        setTimeout(() => {
          Matter.World.remove(world, particles);
          activeParticles = activeParticles.filter(p => !particles.includes(p));
        }, 2500);
    });
  });

  handleResize = () => {
    if (resizeTimeout) clearTimeout(resizeTimeout);
    resizeTimeout = setTimeout(() => {
        if (!matterInstances.render || !sceneRef.value) return;
        currentWidth = sceneRef.value.offsetWidth;
        currentHeight = sceneRef.value.offsetHeight;
        
        matterInstances.render.canvas.width = currentWidth;
        matterInstances.render.canvas.height = currentHeight;
        matterInstances.render.options.width = currentWidth;
        matterInstances.render.options.height = currentHeight;

        const bodies = Matter.Composite.allBodies(world);
        const g = bodies.find(b => b.label === 'Ground');
        const l = bodies.find(b => b.label === 'LeftWall');
        const r = bodies.find(b => b.label === 'RightWall');
        if (g) Matter.Body.setPosition(g, { x: currentWidth / 2, y: currentHeight + wallThickness / 2 });
        if (l) Matter.Body.setPosition(l, { x: 0 - wallThickness / 2, y: currentHeight / 2 });
        if (r) Matter.Body.setPosition(r, { x: currentWidth + wallThickness / 2, y: currentHeight / 2 });
        
        refreshText();
    }, 250);
  };

  window.addEventListener('resize', handleResize);
});

onUnmounted(() => {
  window.removeEventListener('resize', handleResize);
  if (resizeTimeout) clearTimeout(resizeTimeout);
  if (matterInstances.mouse) Matter.Mouse.clearSourceEvents(matterInstances.mouse);
  if (matterInstances.runner) Matter.Runner.stop(matterInstances.runner);
  if (matterInstances.render) { Matter.Render.stop(matterInstances.render); matterInstances.render.canvas?.remove(); }
  if (matterInstances.engine) { Matter.World.clear(matterInstances.engine.world, false); Matter.Engine.clear(matterInstances.engine); }
  codeParticles.length = 0;
  textBodies = [];
  activeParticles = [];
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