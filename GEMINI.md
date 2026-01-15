# Veronica Developer Portfolio - Project Context

## Project Overview

This project is a personal portfolio website built with **Nuxt 4** and **Vue 3**, featuring advanced interactive visual effects. It showcases projects and skills using a modern tech stack including **Matter.js** for 2D physics simulations and **GSAP** for animations.

### Key Technologies
-   **Framework**: Nuxt 4 (Beta)
-   **UI Library**: Vue 3 (Composition API)
-   **Styling**: Tailwind CSS
-   **State Management**: Pinia
-   **Animation & Physics**:
    -   `matter-js`: Physics engine for interactive scenes (e.g., falling code, interactive text).
    -   `gsap`: GreenSock Animation Platform for high-performance animations.
    -   `lenis`: Smooth scrolling.
-   **Linting**: ESLint with Nuxt configuration.

## Getting Started

### Prerequisites
-   Node.js (Ensure compatibility with Nuxt 4)
-   Package Manager (npm, pnpm, yarn, or bun)

### Installation
Install the dependencies:

```bash
npm install
```

### Development Server
Start the development server at `http://localhost:3000`:

```bash
npm run dev
```

### Production Build
Build the application for production:

```bash
npm run build
```

Preview the production build locally:

```bash
npm run preview
```

## Project Structure

The project source code is located in the `app/` directory, as configured in `nuxt.config.ts`.

```
/
├── app/                    # Main source directory
│   ├── assets/             # Static assets (CSS, Images)
│   ├── components/         # Vue components
│   │   ├── Physics/        # Physics-based components (e.g., InteractivePhysicsScene)
│   │   └── ...
│   ├── layouts/            # Nuxt layouts
│   ├── pages/              # Application routes
│   ├── stores/             # Pinia stores for state management
│   └── app.vue             # Root component
├── public/                 # Public static files
├── nuxt.config.ts          # Nuxt configuration
├── package.json            # Project dependencies and scripts
└── tsconfig.json           # TypeScript configuration
```

## Key Components & Logic

### Interactive Physics Scene
-   **Location**: `app/components/Physics/InteractivePhysicsScene.vue`
-   **Functionality**:
    -   Initializes a **Matter.js** engine and renderer.
    -   Renders a "Code Rain" background effect using HTML5 Canvas API within the Matter.js render loop.
    -   Creates interactive text bodies ("VERONICA DEVELOPER") that react to mouse interactions and collisions.
    -   Implements "glitch" visual effects and particle "crumbs" on collision.

### State Management
-   **Store**: `app/stores/projectStore.ts`
    -   **Purpose**: Manages the state of the selected project for the portfolio overlay.
    -   **Data**: Contains mock data for projects (Name, Description, Role, Year, etc.).
-   **Store**: `app/stores/uiStore.ts`
    -   **Purpose**: Manages the global application phases (`HACKING`, `SIVA_LOGO`, `HOME`).
    -   **Usage**: Controls the intro sequence and ensures heavy components (like Physics Scene) are only mounted when the user reaches the `HOME` phase, optimizing LCP and performance.

## Development Conventions

-   **TypeScript**: The project uses TypeScript. Ensure strict typing where possible.
-   **Composition API**: Use `<script setup lang="ts">` for Vue components.
-   **Styling**: Use Tailwind CSS utility classes. Custom styles are in `app/assets/css/main.css`.
-   **Linting**: Run `npm run lint` (if script added) or rely on editor integration for ESLint rules.

## Configuration
-   **Nuxt Config**: `nuxt.config.ts` sets `srcDir` to `'app'`, imports modules (`@nuxtjs/tailwindcss`, `@pinia/nuxt`, `@nuxt/eslint`), and configures CSS.

### Standards
- Always optimize UI/UX first for mobile and tablet, then for desktop following these px sizes: Mobile Portrait up to 767px, Mobile Landscape up to 880px, Vertical Tablet up to 1024px, Horizontal Tablet up to 1200px, Laptop up to 1399px
- When tasked for a new feature, make a new git branch in local.
- Once we accomplished making such feature, merge in the main local branch.
- Never push to the remote repository.

### Feedback
- When you accomplish making a feature ask for feedback, since it's a frontend app, I'll upload screenshot from Chrome directly here, make a folder just for that.
- Make a folder where can I drop a ".Json" files that contains memory benchmark of the website running on Chrome
- Make a file where I can copy paste console logs