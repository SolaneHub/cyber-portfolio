<template>
  <div
    ref="sceneRef"
    class="w-full h-full absolute inset-0 bg-transparent overflow-hidden"
    style="pointer-events: auto;"
  >
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted, reactive } from 'vue';
import Matter from 'matter-js';

const sceneRef = ref<HTMLDivElement | null>(null);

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
  const width = element.offsetWidth;
  const height = element.offsetHeight;

  // Engine setup
  const engine = Matter.Engine.create();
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
      width: width,
      height: height,
      background: 'transparent',
      wireframes: false,
      pixelRatio: window.devicePixelRatio,
    },
  });
  matterInstances.render = render;
  Matter.Render.run(render);

  // --- Initialize Code Particles ---
  const particleCount = Math.floor(width / 15); // Increased density (was /30)
  for (let i = 0; i < particleCount; i++) {
    codeParticles.push({
      x: Math.random() * width,
      y: Math.random() * height,
      text: codeSymbols[Math.floor(Math.random() * codeSymbols.length)]!,
      speed: 1 + Math.random() * 3,
      opacity: 0.1 + Math.random() * 0.4,
      size: 10 + Math.random() * 14
    });
  }

  // --- Background Rendering (Code Rain) & Custom Text Rendering ---
  Matter.Events.on(render, 'afterRender', () => {
    const ctx = render.context;
    
    // --- 1. Draw Code Rain (Background) ---
    // Use destination-over to draw BEHIND existing canvas content (which might be nothing if cleared, but good practice)
    // Actually, Matter.js clears canvas. 'afterRender' draws ON TOP of physics bodies (debug bodies).
    // But since we have hidden physics bodies (render.visible = false), we are responsible for drawing everything.
    // So we should draw Code Rain FIRST, then the text.
    
    // However, if we want to be safe and draw "behind" whatever is already there:
    ctx.globalCompositeOperation = 'destination-over';

    ctx.font = '14px "JetBrains Mono", monospace';
    ctx.textAlign = 'center';
    
    codeParticles.forEach(p => {
      // Update
      p.y += p.speed;
      if (p.y > height) {
        p.y = -20;
        p.x = Math.random() * width;
        p.text = codeSymbols[Math.floor(Math.random() * codeSymbols.length)]!;
      }

      // Draw
      ctx.globalAlpha = p.opacity;
      ctx.fillStyle = '#00ff41'; // Matrix Green / Neon
      ctx.font = `${p.size}px "JetBrains Mono", monospace`;
      
      // Neon Glow
      ctx.shadowBlur = 4;
      ctx.shadowColor = '#00ff41';
      
      ctx.fillText(p.text, p.x, p.y);
      
      // Reset
      ctx.shadowBlur = 0;
      ctx.globalAlpha = 1;
    });

    // Reset composite operation to default for foreground text
    ctx.globalCompositeOperation = 'source-over';


    // --- 2. Draw Interactive Text (Foreground) ---
    const bodies = Matter.Composite.allBodies(world);
    const fontStyle = `900 ${Math.min(width * 0.12, 160)}px "Inter", sans-serif`;

    bodies.forEach(body => {
      if (body.label === 'TextChar') {
        const char = (body as any).char;
        const isSolid = (body as any).isSolid;

        ctx.font = fontStyle;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        
        // Glitch Logic
        const isGlitch = Math.random() < 0.02; // 2% chance per frame
        const offsetX = isGlitch ? (Math.random() - 0.5) * 10 : 0;
        const offsetY = isGlitch ? (Math.random() - 0.5) * 5 : 0;
        
        const x = body.position.x + offsetX;
        const y = body.position.y + offsetY;

        if (isSolid) {
          ctx.fillStyle = isGlitch ? '#ff003c' : 'rgba(255, 255, 255, 0.9)'; // Glitch Color Red
          if (isGlitch) ctx.shadowColor = '#00f0ff'; // Cyan shadow
          if (isGlitch) ctx.shadowBlur = 10;

          ctx.fillText(char, x, y);

          // Reset
          if (isGlitch) ctx.shadowBlur = 0;
        } else {
           ctx.lineWidth = 2;
           ctx.strokeStyle = isGlitch ? '#00f0ff' : 'rgba(255, 255, 255, 0.5)'; // Cyan Stroke glitch
           ctx.strokeText(char, x, y);
        }
      } 
    });
  });

  // --- Boundaries (Walls & Ground) ---
  const wallThickness = 60;
  
  const createWall = (x: number, y: number, w: number, h: number, label: string) => {
    return Matter.Bodies.rectangle(x, y, w, h, {
      isStatic: true,
      label: label,
      render: { visible: false }
    });
  };

  const ground = createWall(width / 2, height + wallThickness / 2, width * 2, wallThickness, 'Ground');
  const leftWall = createWall(0 - wallThickness / 2, height / 2, wallThickness, height * 2, 'LeftWall');
  const rightWall = createWall(width + wallThickness / 2, height / 2, wallThickness, height * 2, 'RightWall');

  Matter.World.add(world, [ground, leftWall, rightWall]);

  // --- Interactive Text: VERONICA DEVELOPER ---
  const fontSize = Math.min(width * 0.12, 160);
  const fontStyle = `900 ${fontSize}px "Inter", sans-serif`;
  
  const createTextLine = (text: string, y: number) => {
    const ctx = render.context;
    ctx.font = fontStyle;
    
    const totalWidth = ctx.measureText(text).width;
    const startX = (width - totalWidth) / 2;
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

  const line1Y = height * 0.35;
  const line2Y = height * 0.35 + fontSize * 1.1;

  const textBodies1 = createTextLine("FULL STACK", line1Y);
  const textBodies2 = createTextLine("DEVELOPER", line2Y);

  Matter.World.add(world, [...textBodies1, ...textBodies2]);

  // --- Crumbs Effect ---
  const createCrumbs = (x: number, y: number, w: number, h: number) => {
    const particleCount = 16;
    const particles = [];
    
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

    // Remove crumbs after 5 seconds to prevent memory leak
    setTimeout(() => {
      Matter.World.remove(world, particles);
    }, 5000);
  };

  // --- Collision Handling ---
  const handleCollision = (event: Matter.IEventCollision<Matter.Engine>) => {
    const pairs = event.pairs;
    pairs.forEach((pair) => {
      const charBody = pair.bodyA.label === 'TextChar' ? pair.bodyA : pair.bodyB.label === 'TextChar' ? pair.bodyB : null;
      const otherBody = pair.bodyA === charBody ? pair.bodyB : pair.bodyA;

      if (charBody && !otherBody.isStatic && (charBody as any).isSolid) {
        (charBody as any).isSolid = false;
        charBody.isSensor = true;
        const w = charBody.bounds.max.x - charBody.bounds.min.x;
        const h = charBody.bounds.max.y - charBody.bounds.min.y;
        createCrumbs(charBody.position.x, charBody.position.y, w, h);
      }
    });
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

  // --- Resize Handling ---
  handleResize = () => {
    if (!matterInstances.render || !sceneRef.value) return;

    const newWidth = sceneRef.value.offsetWidth;
    const newHeight = sceneRef.value.offsetHeight;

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
  (matterInstances as any).onAfterRender = null; // We'll set this below
  (matterInstances as any).onCollisionStart = handleCollision;
});

onUnmounted(() => {
  window.removeEventListener('resize', handleResize);
  
  if (matterInstances.mouse) Matter.Mouse.clearSourceEvents(matterInstances.mouse);
  if (matterInstances.runner) Matter.Runner.stop(matterInstances.runner);
  
  if (matterInstances.render) {
    Matter.Render.stop(matterInstances.render);
    // Remove all event listeners from the render instance
    Matter.Events.off(matterInstances.render);
    if (matterInstances.render.canvas) matterInstances.render.canvas.remove();
  }

  if (matterInstances.engine) {
    // Remove all event listeners from the engine instance
    Matter.Events.off(matterInstances.engine);
    Matter.World.clear(matterInstances.engine.world, false);
    Matter.Engine.clear(matterInstances.engine);
  }

  // Clear particles array
  codeParticles.length = 0;
});
</script>