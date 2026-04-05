# NEXUS — 3D Interactive Website

A visually stunning, fully responsive 3D website built with **React**, **Three.js (React Three Fiber)**, **GSAP**, **Framer Motion**, and **Tailwind CSS**.

## Features

| Feature | Details |
|---|---|
| 3D Hero Scene | Animated torus knot, floating satellites, starfield, bloom + chromatic aberration post-processing |
| Mouse Parallax | Camera tracks cursor with smooth lerp interpolation |
| 3D About Globe | Rotating icosahedron with orbital rings and sparkles |
| Project Cards | 3D CSS tilt effect on hover, category filter, stagger reveal |
| Video Section | YouTube embed with **true lazy loading** — iframe only renders after user clicks play |
| Scroll Animations | Framer Motion viewport-triggered fade/slide animations throughout |
| Smooth Scroll | Lenis smooth scroll integrated across the whole page |
| Custom Cursor | Lag-following cursor ring with blend mode |
| Marquee Ticker | Dual-direction scrolling text strips |
| Contact Form | Glassmorphism form with animated success state |
| Code Splitting | Three.js canvases are lazy-loaded; chunks split for optimal caching |

---

## Getting Started

### Prerequisites
- **Node.js** 18+
- **npm** 9+

### Installation

```bash
# Clone or download the project, then:
cd 3d-website
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Production Build

```bash
npm run build
npm run preview   # serve the built output locally
```

---

## Customisation

### Swap the YouTube video
Edit `src/components/sections/VideoSection.jsx`, line 18:

```js
const FEATURED_VIDEO = {
  id: 'YOUR_YOUTUBE_VIDEO_ID',   // ← replace this
  title: 'Your video title',
  ...
}
```

### Change brand colours
Edit `tailwind.config.js` → `theme.extend.colors`.  
Core CSS variables are in `src/index.css` under `:root`.

### Add / edit projects
Edit the `PROJECTS` array in `src/components/sections/ProjectsSection.jsx`.

### Replace placeholder contact form
The form in `ContactSection.jsx` calls a simulated timeout. Replace with your
preferred service (Resend, EmailJS, Formspree, etc.) inside `handleSubmit`.

---

## Deployment

### Vercel (recommended)

```bash
npm install -g vercel
vercel
```

### Netlify

```bash
npm run build
# drag the `dist/` folder into netlify.com/drop
```

Or add a `netlify.toml`:

```toml
[build]
  command   = "npm run build"
  publish   = "dist"
```

### GitHub Pages

```bash
npm install -D gh-pages
# add to package.json scripts:
# "deploy": "gh-pages -d dist"
npm run build && npm run deploy
```

---

## Tech Stack

- [React 18](https://react.dev)
- [Three.js](https://threejs.org) via [React Three Fiber](https://r3f.docs.pmnd.rs)
- [@react-three/drei](https://github.com/pmndrs/drei) — helpers (Stars, Float, MeshDistortMaterial…)
- [@react-three/postprocessing](https://github.com/pmndrs/react-postprocessing) — Bloom, ChromaticAberration
- [GSAP](https://greensock.com/gsap/) — scroll-triggered animations
- [Framer Motion](https://www.framer.com/motion/) — React component animations
- [Lenis](https://github.com/darkroomengineering/lenis) — smooth scroll
- [Tailwind CSS v3](https://tailwindcss.com)
- [Vite 5](https://vitejs.dev)
