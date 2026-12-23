# Harsha Vardhan Maradana — Neural Universe Portfolio

A 3D interactive personal portfolio built with **React, TypeScript, Vite, TailwindCSS, Three.js (`@react-three/fiber`, `@react-three/drei`, `@react-three/postprocessing`), GSAP ScrollTrigger, and Framer Motion**.

## Features

- **Neural Universe 3D Background**: Instanced neural core (420 nodes on desktop, 220 on mobile) with synapse connections, cursor-proximity glow, 4 interactive skill orbit rings, starfield, and data-stream particles.
- **Scroll-Driven Camera Choreography**: GSAP ScrollTrigger drives smooth damped camera flight across 7 stations (`Hero → About → Skills → Projects → Roadmap → Experience/Certifications → Contact`).
- **Single-Config Data**: All personal facts, projects, skills, roadmap stages, experience, and certifications live in `src/data/profile.ts`.
- **Performance & Accessibility**: Lazy-loaded 3D canvas after first paint, capped DPR (`1.75` desktop / `1.25` mobile), pauses rendering when tab is hidden, respects `prefers-reduced-motion`, and falls back gracefully if WebGL is unavailable.

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```

## Deployment

### GitHub Pages / Static Hosting
1. Run `npm run build` — outputs static files to `dist/`.
2. `vite.config.ts` uses `base: './'` so assets resolve cleanly on GitHub Pages subpaths (`https://<user>.github.io/<repo>/`) and custom domains.
3. Deploy the `dist/` directory to GitHub Pages, Vercel, or Netlify.
