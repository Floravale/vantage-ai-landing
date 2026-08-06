# Vantage — AI SaaS Landing Page

A premium, dark-themed landing page for a fictional AI infrastructure product,
built with Vite, React, and Tailwind CSS. Glassmorphism panels, blue/cyan
gradient accents, and an Apple/Linear/Framer-inspired visual language.

## Stack

- Vite 5
- React 18
- Tailwind CSS 3
- lucide-react (icons)

## Getting started

```bash
npm install
npm run dev
```

Then open the local URL Vite prints (typically `http://localhost:5173`).

## Build for production

```bash
npm run build
npm run preview
```

## Project structure

```
vantage/
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
├── public/
│   └── vantage-icon.svg
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── index.css
    └── components/
        ├── Navbar.jsx
        ├── Hero.jsx
        ├── TrustedBy.jsx
        ├── Features.jsx
        ├── Dashboard.jsx
        ├── Testimonials.jsx
        ├── Pricing.jsx
        ├── FAQ.jsx
        ├── CTA.jsx
        └── Footer.jsx
```

## Customizing

- Colors, fonts, and shadows are defined as design tokens in `tailwind.config.js`.
- Shared utility classes (`.glass-card`, `.btn-primary`, `.gradient-text`, etc.)
  live in `src/index.css` under `@layer components`.
- Copy for every section lives directly in its component file — edit freely.
