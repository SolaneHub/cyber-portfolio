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

// Project names to display
const projectNames = [
  "Nexus AI", "EcoTrack", "Cyber Dash", 
  "Vortex App", "Quantum UI", "Flow State", 
  "Zen Task", "Crypto Folio", "Pixel Art", 
  "Sound Wave", "Alpha Bot", "Neon Market"
];

const matterInstances = reactive<{
  engine: Matter.Engine | null;
  runner: Matter.Runner | null;
  render: Matter.Render | null;
}>({
  engine: null,
  runner: null,
  render: null,
});

const colors = ['#FF6347', '#4682B4', '#32CD32', '#FFD700', '#DA70D6', '#20B2AA', '#FFA07A', '#2E8B57'];
let handleResize: () => void;
let updateMouseBody: (event: MouseEvent) => void;
let updateTouchBody: (event: TouchEvent) => void;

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

  // --- Falling Project Bubbles ---
  const initialObjects: Matter.Body[] = [];
  
  projectNames.forEach((name, i) => {
    const radius = 45 + Math.random() * 15; 
    const x = Math.random() * (width - 100) + 50;
    const y = -Math.random() * 1000 - 100; 
    
    const obj = Matter.Bodies.circle(x, y, radius, {
      label: name, 
      restitution: 0.6,
      friction: 0.5,
      render: { 
        fillStyle: colors[i % colors.length],
        strokeStyle: '#ffffff55',
        lineWidth: 2
      },
    });
    initialObjects.push(obj);
  });
  Matter.World.add(world, initialObjects);

  // --- Custom Rendering for Text ---
  Matter.Events.on(render, 'afterRender', () => {
    const ctx = render.context;
    
    ctx.font = 'bold 14px "Inter", sans-serif'; 
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = 'white';
    ctx.shadowColor = 'rgba(0,0,0,0.5)';
    ctx.shadowBlur = 4;
    ctx.shadowOffsetX = 1;
    ctx.shadowOffsetY = 1;

    const bodies = Matter.Composite.allBodies(world);
    
    bodies.forEach(body => {
      if (!body.isStatic && body.label !== 'MouseBody') {
        ctx.fillText(body.label, body.position.x, body.position.y);
      }
    });
    
    ctx.shadowBlur = 0;
    ctx.shadowOffsetX = 0;
    ctx.shadowOffsetY = 0;
  });

  // --- Interaction (Push instead of Grab) ---
  
  // Create a body representing the mouse cursor
  // Use a larger radius for easier pushing
  const mouseBody = Matter.Bodies.circle(0, 0, 40, {
    isStatic: true, // Controlled manually
    label: 'MouseBody',
    render: { visible: false } // Invisible "force field" around mouse
  });
  Matter.World.add(world, mouseBody);

  // Event Listeners to move the mouse body
  updateMouseBody = (event: MouseEvent) => {
    Matter.Body.setPosition(mouseBody, { x: event.offsetX, y: event.offsetY });
  };
  
  updateTouchBody = (event: TouchEvent) => {
    const touch = event.touches[0];
    if(touch) {
        const rect = render.canvas.getBoundingClientRect();
        Matter.Body.setPosition(mouseBody, { x: touch.clientX - rect.left, y: touch.clientY - rect.top });
    }
  };

  render.canvas.addEventListener('mousemove', updateMouseBody);
  render.canvas.addEventListener('touchmove', updateTouchBody);


  // --- Resize Handling ---
  handleResize = () => {
    if (!matterInstances.render || !sceneRef.value) return;

    const newWidth = sceneRef.value.offsetWidth;
    const newHeight = sceneRef.value.offsetHeight;

    matterInstances.render.canvas.width = newWidth;
    matterInstances.render.canvas.height = newHeight;
    matterInstances.render.options.width = newWidth;
    matterInstances.render.options.height = newHeight;
    matterInstances.render.bounds.max.x = newWidth;
    matterInstances.render.bounds.max.y = newHeight;

    const bodies = Matter.Composite.allBodies(world);
    const ground = bodies.find(b => b.label === 'Ground');
    const rightWall = bodies.find(b => b.label === 'RightWall');
    const leftWall = bodies.find(b => b.label === 'LeftWall');

    if (ground) {
      Matter.Body.setPosition(ground, { x: newWidth / 2, y: newHeight + wallThickness / 2 });
      Matter.Body.scale(ground, newWidth / (ground.bounds.max.x - ground.bounds.min.x) * 2, 1);
    }
    if (rightWall) {
      Matter.Body.setPosition(rightWall, { x: newWidth + wallThickness / 2, y: newHeight / 2 });
       Matter.Body.setAngle(rightWall, 0);
       const currentHeight = rightWall.bounds.max.y - rightWall.bounds.min.y;
       Matter.Body.scale(rightWall, 1, newHeight * 2 / currentHeight);
    }
    if (leftWall) {
       Matter.Body.setPosition(leftWall, { x: 0 - wallThickness / 2, y: newHeight / 2 });
       Matter.Body.setAngle(leftWall, 0);
       const currentHeight = leftWall.bounds.max.y - leftWall.bounds.min.y;
       Matter.Body.scale(leftWall, 1, newHeight * 2 / currentHeight);
    }
  };
  window.addEventListener('resize', handleResize);
});

onUnmounted(() => {
  window.removeEventListener('resize', handleResize);
  
  if (matterInstances.render && matterInstances.render.canvas) {
    if (updateMouseBody) matterInstances.render.canvas.removeEventListener('mousemove', updateMouseBody);
    if (updateTouchBody) matterInstances.render.canvas.removeEventListener('touchmove', updateTouchBody);
  }

  if (matterInstances.runner) Matter.Runner.stop(matterInstances.runner);
  if (matterInstances.engine) Matter.Engine.clear(matterInstances.engine);
  if (matterInstances.render) {
    Matter.Render.stop(matterInstances.render);
    if (matterInstances.render.canvas) {
      matterInstances.render.canvas.remove();
    }
  }
});
</script>