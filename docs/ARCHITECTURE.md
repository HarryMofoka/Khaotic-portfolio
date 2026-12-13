# KHAOTIC Portfolio Architecture

## Overview

KHAOTIC is Harry Mofoka's creative developer portfolio built with React 19, TypeScript, Vite 6, Tailwind CSS v4, GSAP ScrollTrigger, Lenis smooth scrolling, and Web Audio synthesis.

## Structure

- `src/App.tsx` — Root router (`/`, `/work`, `/lab`, `/about`, `/contact`, and `*` 404 fallback), Lenis + GSAP ScrollTrigger sync, and global overlays (`Navbar`, `MenuOverlay`, `ProjectModal`, `AmbientSound`, `CustomCursor`).
- `src/context/MoodContext.tsx` — Five-mood CSS custom-property theme engine (`default`, `midnight`, `ember`, `toxic`, `ghost` light mode).
- `src/data/projects.ts` — Typed portfolio case studies (`NextOS Desktop`, `CryptoWave Sandbox`, `Kalm-LMS Curriculum`) with dynamic `techSpecs`, `galleryImages`, and GitHub links.
- `src/components/HeroCanvas.tsx` — 3D simplex noise field with off-screen (`IntersectionObserver`), `document.hidden`, and `prefers-reduced-motion` throttling.
- `src/components/TheLab.tsx` — Interactive experiment cards launching a live parameter sandbox modal.
- `src/views/ContactPage.tsx` — Social links (Email, GitHub, LinkedIn, Instagram), one-click copy-email button, and validated inquiry form with optional `VITE_CONTACT_ENDPOINT` / `localStorage` fallback.
- `vercel.json` — SPA fallback rewrites and HTTP security headers.
