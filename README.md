# Deepak V — Software Engineering Portfolio

Personal engineering portfolio for **Deepak V** (Full Stack Developer, Computer Science Engineering Student, and Open-Source Developer).

**Live Website:** https://deepakvdev.vercel.app/  
**Repository:** https://github.com/DeepakV077/deepak_resume

---

## Overview

Designed and built with a minimal editorial system (`#FFFFFF` / `#111111` / `#2563EB`) to present open-source tooling, full-stack business applications, client websites, published patent research, technical experience, and engineering foundations clearly for recruiters and clients.

---

## Technology Stack

- **Framework:** React 19 + Vite 8
- **Styling:** Tailwind CSS v4 + CSS Custom Properties (`src/styles/variables.css`)
- **Icons:** `react-icons`
- **Contact Delivery:** `@emailjs/browser` (environment-configured)
- **Linting & Testing:** ESLint 10 + Node.js built-in test runner (`node --test`)
- **Hosting:** Vercel (with security headers configured in `vercel.json`)

---

## Key Features

- **Editorial Selected Work Showcase:** Prioritized showcase featuring **SecureTrail** (open-source TypeScript security CLI on npm) and **Kareem Bhai Veetu Biryani** (full-stack food ordering & delivery system), followed by **OceanAI**, **Zyra Academy**, **Mazhai Thuli**, **Avis Saloon**, **UR Salon**, and **AffordShop**.
- **Shareable Case Studies:** Accessible project case-study dialog (`?project=<slug>`) with keyboard focus trapping, `Escape`-to-close, background scroll lock, and fallback preview states.
- **Research & Innovation Section:** Dedicated published patent application showcase (`202641077732` · Publication No. `28/2026`) with copyable application number, IPC classifications, and Intellectual Property India verification link.
- **Accessible Navigation:** Scroll-spy synchronized pill navigation on desktop and keyboard-accessible mobile drawer, plus skip-to-content link and `prefers-reduced-motion` support.
- **Privacy-First Contact Workflow:** Environment-configured EmailJS contact form with validation, honeypot spam protection, and honest configuration fallback without exposing private personal contact credentials.
- **SEO & Performance:** Open Graph, Twitter Card, canonical link, `robots.txt`, `sitemap.xml`, JSON-LD structured data, SVG/Apple icons, WebP images, and lazy-loaded case study modal.

---

## Architecture Overview

```text
deepak-portfolio/
├── public/
│   ├── apple-touch-icon.png
│   ├── favicon.svg
│   ├── og-image.png
│   ├── profile.webp
│   ├── robots.txt
│   ├── sitemap.xml
│   └── projects/*.webp
├── src/
│   ├── components/
│   │   ├── Navbar/          # Sticky header, GooeyNav scroll-spy pill, mobile drawer
│   │   ├── ProjectModal/    # Lazy-loaded accessible case study dialog
│   │   └── ui/              # Shared ResumeAction and SectionHeader primitives
│   ├── data/                # Centralized profile, projects, experience, research, skills, achievements
│   ├── hooks/               # useScrollSpy hook
│   ├── pages/               # Home page composition
│   ├── sections/            # Hero, TechShowcase, Projects, About, Experience, Research, Achievements, Skills, Contact, Footer
│   └── styles/              # Design tokens (variables.css) and base styles (globals.css)
├── tests/                   # Automated content, asset, and invariant verification tests
├── .env.example
├── vercel.json
└── vite.config.js
```

---

## Getting Started

### Prerequisites

- Node.js 20+
- npm

### Installation

```bash
git clone https://github.com/DeepakV077/deepak_resume.git
cd deepak_resume
npm install
```

### Environment Variables

Copy `.env.example` to `.env` when configuring optional services:

```bash
cp .env.example .env
```

| Variable | Purpose | Required |
|---|---|---|
| `VITE_EMAILJS_SERVICE_ID` | EmailJS service identifier for contact form delivery | Optional |
| `VITE_EMAILJS_TEMPLATE_ID` | EmailJS template identifier | Optional |
| `VITE_EMAILJS_PUBLIC_KEY` | EmailJS public key | Optional |
| `VITE_RESUME_URL` | Path or URL to an updated downloadable resume PDF (e.g., `/resume.pdf`) | Optional |

> **Security Note:** Vite exposes all `VITE_*` variables to the client bundle. Never store private API secrets in `VITE_*` variables.

### Development & Verification Commands

```bash
npm run dev      # Start local Vite development server
npm run build    # Build production bundle into dist/
npm run preview  # Preview the production build locally
npm run lint     # Run ESLint across the repository
npm test         # Run automated verification tests
```

---

## Deployment (Vercel)

1. Push your approved branch to GitHub.
2. Import the repository in Vercel with framework preset **Vite**, build command `npm run build`, and output directory `dist`.
3. Add any optional `VITE_EMAILJS_*` and `VITE_RESUME_URL` environment variables in Vercel Project Settings.
4. Security headers (`X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`) are automatically applied via `vercel.json`.

---

## Accessibility & Performance Considerations

- Semantic landmarks (`header`, `nav`, `main`, `section`, `footer`), skip-to-content link, and single `<h1>` heading hierarchy.
- Keyboard-accessible modal and mobile menu with focus restoration and `Escape` dismissal.
- `prefers-reduced-motion` support disabling smooth scrolling and marquee animation.
- Optimized WebP assets (~90% image payload reduction compared to original PNGs) with explicit aspect ratios and lazy loading below the fold.

---

## Author

**Deepak V**  
Full Stack Developer · Open-Source Developer · Technical Lead at Zyra Academy  
- GitHub: https://github.com/DeepakV077  
- LinkedIn: https://linkedin.com/in/deepakv30082006
