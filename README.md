# ANVIO TECH Corporate Website

Frontend corporate website for **ANVIO TECH** — an MSME-registered technology startup combining software, hardware, embedded systems, AI/ML, electronics, EdTech, and mentorship.

## Tech Stack
- React + Vite + JavaScript
- Tailwind CSS v4 + CSS custom properties (`src/styles/index.css`)
- React Router (`react-router-dom`) with `React.lazy` route code-splitting
- Framer Motion (`MotionConfig reducedMotion="user"`) + Lenis smooth scroll
- Lucide React icons + local `@fontsource` fonts (`Sora`, `DM Sans`, `JetBrains Mono`)
- `react-helmet-async` for per-page SEO, Open Graph, Twitter, canonical links, and JSON-LD schema

## Install, Run & Build
```bash
npm install
npm run dev       # Start local dev server (http://localhost:5173)
npm run build     # Production build into dist/
npm run preview   # Preview production build locally
```

## Folder Structure
```text
├── assets/               # Original source assets (logo & team photos)
├── public/               # Static files (favicon.png, og-logo.png, robots.txt, sitemap.xml)
├── src/
│   ├── assets/           # Bundled assets (logo, team, products, projects, workshops)
│   ├── components/
│   │   ├── animations/   # Reveal, StaggerGroup, TextReveal, HeadingReveal, ParallaxBox, Marquee, etc.
│   │   ├── layout/       # Navbar, Footer, FloatingContact, Preloader, PageMeta, PageTransition, ScrollToTop
│   │   ├── sections/     # HeroCanvas, HeroLogoLockup, WhatWeDoSection, ServicesPreviewSection, ProcessSection, ProductDiagrams
│   │   └── ui/           # Button, Card, Container, SectionLabel, Tag, Accordion
│   ├── data/             # All copy, routes, and asset references (zero hard-coded content in components)
│   ├── hooks/            # useLenis, usePrefersReducedMotion, useFormValidation
│   ├── pages/            # Home, About, Services, Technologies, Products, ProductDetail, Projects, Team, Workshops, Careers, Contact, NotFound
│   ├── styles/           # index.css (theme tokens + prefers-reduced-motion)
│   └── utils/            # cn.js, submitForm.js
├── TODO_CONTENT.md       # Checklist of pending real assets & details
└── vite.config.js
```

## Updating Content & Assets

### 1. Replace the Logo
- Place your updated transparent PNG in `src/assets/logo/`.
- Update the import in `src/data/company.js`.
- Also update `public/favicon.png` and `public/og-logo.png`.

### 2. Add or Remove Team Members (`src/data/team.js`)
- Place member photos in `src/assets/team/`.
- Edit `src/data/team.js` (the sole source of team data):
```js
export const team = [
  {
    id: 'unique-id',
    name: 'Full Name',
    role: 'Designation',
    photo: new URL('../assets/team/your-photo.png', import.meta.url).href,
    linkedin: 'https://linkedin.com/in/...',
    group: 'leadership', // 'leadership' | 'team'
  },
];
```
- If `photo` is omitted or empty, a neutral initials placeholder is rendered automatically.

### 3. Update Services, Products, Projects & Contact Details
- **Company & Contact:** `src/data/company.js` (replace `'TODO: ...'` strings with real email, phone, location, and social URLs).
- **Services:** `src/data/services.js` (`serviceGroups` and `serviceDescriptions`).
- **Products:** `src/data/products.js` (`status`, descriptions, `techGroups`, `logo`, `screenshots`).
- **Projects:** `src/data/projects.js` (add project objects following the commented schema).
- **Workshops:** `src/data/workshops.js` (`description`, `poster`).
- **Life at ANVIO TECH Gallery:** `src/data/gallery.js` (optional; add up to 6 real photos of the team at work, hardware bench, or workshop sessions — the section stays hidden while empty).

### 4. Add Product Images & Workshop Posters Later
- Place product logos/screenshots in `src/assets/products/` and update `logo.src` (`isPlaceholder: false`) and `screenshots` in `src/data/products.js`.
- Place workshop posters in `src/assets/workshops/` and update `poster.src` (`isPlaceholder: false`) in `src/data/workshops.js`.

### 5. Connect Contact & Careers Forms Later
- Both forms share `src/utils/submitForm.js`. Replace the placeholder return block in `submitForm(formType, payload)` with your Formspree, EmailJS, or backend API `fetch` call.

## Deploying (Vercel / Netlify)
- **Build Command:** `npm run build`
- **Output Directory:** `dist`
- **SPA Routing:** Ensure all routes rewrite to `/index.html` (e.g., `vercel.json` rewrites or Netlify `_redirects` `/* /index.html 200`).
