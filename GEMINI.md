# ⚡ Project: Cyberpunk Personal Portfolio

## 📂 Overview
This project is a personal portfolio website built with **Nuxt 4** and **Vue 3**, featuring advanced interactive visual effects.

* **Vibe & Theme:** Based solely and exclusively on **Cyberpunk 2077**.
* **Animation Goals:** Using **GSAP** and **Lenis**, I'm working on getting animations and 3D/2D shapes that are *Awwwards.com* level.
* **State Management:** All managed using **PINIA**.

---

## 👾 Personal Interests
Beyond showcasing my work as a **Developer**, this portfolio reflects my personal passions:
* **Video Games**
* **Anime**
* **Manga**

---

## 🎨 UI/UX & Responsive Design
Using **Tailwind CSS**, your goal is to have a **mobile-first approach**. Only then should you focus on desktop UI/UX.

**Strict Breakpoint Resolutions:**

```text
- sm:  640px
- md:  768px
- lg:  1024px
- xl:  1280px
- 2xl: 1536px
```

---

## 🔧 Git Workflow & Version Control
Every time I'm asked to make a new feature, you must follow this strict workflow:

1.  **Create Branch:** Make a new git branch.
2.  **Code:** Make changes to the codebase.
3.  **Verify:** Always check code correctness using TypeScript check (`npx nuxi typecheck`) and linting (`npm run lint`). Use (`npm run lint:fix`) to automatically fix linting issues.
4.  **Push:** Push the branch remotely.
5.  **Merge:** Merge only when asked to.
6.  **Retention:** **Never delete the branch.**

---

## 🖥️ Windows Environment Reminder
**CRITICAL:** You are running on **Windows (win64)** using **PowerShell**.
- The `&&` operator is NOT supported in older PowerShell versions.
- **ALWAYS** chain commands using `;` (semicolon) OR execute them in separate `run_shell_command` calls.
- Example: `git add . ; git commit -m "msg"`
