# KHAOTIC — Harry Mofoka Portfolio

A sensory creative-engineering portfolio built with **React 19**, **TypeScript**, **Vite 6**, **Tailwind CSS v4**, **GSAP + ScrollTrigger**, **Lenis**, and the **Web Audio API**.

## Features

- **5 Adaptive Moods (`MoodContext`):** Includes `default`, `midnight`, `ember`, `toxic`, and high-contrast `ghost` light mode with consistent CSS variable theming.
- **Real Case Studies & Cycling Modal (`ProjectModal`):** Displays project-specific gallery images, dynamic `Tech Specs`, GitHub links, `Escape` dismissal, and working `Next Story` navigation.
- **Interactive Lab Sandbox (`TheLab`):** Click any experiment card to open live typography/glitch distortion controls.
- **Generative Hero Canvas & Delegated Cursor:** Simplex-noise canvas throttled when off-screen, hidden, or under `prefers-reduced-motion`, plus leak-free delegated custom cursor and transparent `destination-out` ink trail.
- **Validated Contact Workflow (`ContactPage`):** Copy-to-clipboard email, LinkedIn/GitHub/Instagram links, and validated inquiry form (posts to `VITE_CONTACT_ENDPOINT` or persists locally in `localStorage`).

## Getting Started

```bash
npm install
npm run dev
```

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start Vite development server |
| `npm run lint` | Run ESLint v9 flat config checks |
| `npm test` | Run automated Node test suite |
| `npm run build` | Type-check (`tsc -b`) and build production bundle |

## Documentation & License

- Architecture overview: [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md)
- License: [MIT](LICENSE)
