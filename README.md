# Taras - Personal Portfolio Website

A production-ready personal portfolio website for a Full Stack Developer & AI Automation Engineer. Built with React 19, TypeScript, Vite, Tailwind CSS, and Framer Motion.

## Features

- **Hero Section** — Name, headline, subtitle, CTAs (View Projects, Contact, Download CV), social links
- **About** — Professional summary, focus areas, location/availability
- **Featured Projects** — 3 project cards with modal detail views (NutriBot, Business CRM, Local AI Video Studio)
- **Expertise** — 4 skill categories (Frontend, Backend, Database, AI & Automation) with proficiency badges
- **Experience** — Timeline with 3 professional roles + education
- **Contact** — Contact methods (Email, GitHub, LinkedIn, Fiverr) + functional contact form
- **CV Download** — Dynamically generated PDF (A4, professional layout)
- **Responsive** — Mobile-first, works on all screen sizes
- **Accessible** — Semantic HTML, ARIA labels, keyboard navigation, reduced-motion support
- **SEO Ready** — Meta tags, Open Graph, Twitter Cards, JSON-LD structured data

## Tech Stack

- **React 19** + **TypeScript**
- **Vite** — Build tool & dev server
- **Tailwind CSS v3** — Utility-first styling with custom design tokens
- **Framer Motion** — Animations & transitions
- **React Router v7** — Client-side routing
- **React Scroll** — Smooth scroll navigation
- **Lucide React** — Icons
- **pdf-lib** — PDF generation
- **Oxlint** — Fast linting

## Getting Started

### Prerequisites

- Node.js 18+
- npm 9+

### Installation

```bash
cd personal_portfolio
npm install
```

### Development

```bash
npm run dev
```
Opens at `http://localhost:5173` with HMR.

### Build for Production

```bash
npm run build
```
Runs:
1. CV PDF generation (`scripts/generate-cv.mjs`)
2. TypeScript type check (`tsc -b`)
3. Vite production build (`vite build`)

Output in `dist/` — ready for static hosting.

### Preview Production Build

```bash
npm run preview
```
Serves `dist/` at `http://localhost:4173`.

### Lint

```bash
npm run lint
```

### Generate CV Only

```bash
npm run generate:cv
```
Creates `public/cv.pdf`.

## Project Structure

```
personal_portfolio/
├── public/                 # Static assets
│   ├── assets/             # Project images (SVG placeholders)
│   ├── cv.pdf              # Generated CV
│   ├── favicon.svg
│   ├── 404.html
│   └── site.webmanifest
├── scripts/
│   └── generate-cv.mjs     # Build-time CV PDF generator
├── src/
│   ├── components/
│   │   ├── ui/             # Reusable UI components (Button, Card, Badge, LinkIcon)
│   │   ├── sections/       # Page sections (Hero, About, Projects, Expertise, Experience, Contact, Header)
│   │   └── layout/         # Layout components (Footer)
│   ├── data/
│   │   └── portfolio.ts    # All content data (personal info, projects, skills, experience, etc.)
│   ├── hooks/
│   │   └── useCV.ts        # CV download hook
│   ├── types/
│   │   └── index.ts        # TypeScript interfaces
│   ├── utils/
│   │   └── cn.ts           # clsx utility
│   ├── App.tsx             # Root component
│   ├── main.tsx            # Entry point
│   ├── index.css           # Global styles + Tailwind imports
│   └── App.css             # Component-specific styles
├── index.html              # HTML template with SEO meta tags
├── tailwind.config.js      # Tailwind configuration with design tokens
├── postcss.config.js
├── tsconfig.json
├── package.json
└── README.md
```

## Configuration

### Personal Information

Edit `src/data/portfolio.ts` to customize:
- `personalInfo` — Name, headline, subtitle, email, location, social links
- `projects` — Project details, tech stacks, images, links
- `skillCategories` — Skills with levels and years of experience
- `experience` — Professional roles with achievements
- `education` — Degrees and institutions
- `languages` — Language proficiencies
- `certifications` — Certifications with URLs

### Social Links

Update URLs in `personalInfo.socialLinks`:
- GitHub
- LinkedIn
- Fiverr
- Email

### Design Tokens

Customize colors, spacing, typography in:
- `src/index.css` — CSS custom properties
- `tailwind.config.js` — Tailwind theme extension

## Deployment

### Cloudflare Pages (Recommended)

1. Push repository to GitHub
2. In Cloudflare Pages dashboard: **Create a project** → Connect to GitHub repo
3. Build settings:
   - **Build command**: `npm run build`
   - **Build output directory**: `dist`
   - **Root directory**: (leave empty if repo root)
4. Environment variables: None required
5. Deploy

### Other Static Hosts

The `dist/` folder contains static assets compatible with:
- Netlify
- Vercel
- GitHub Pages
- AWS S3 + CloudFront
- Any static file server

### Custom Domain

Add your domain in Cloudflare Pages settings and configure DNS.

## CV Generation

The CV is generated at build time via `scripts/generate-cv.mjs` using `pdf-lib`. It creates a professional A4 PDF with:
- Header (name, title, contact info)
- Professional summary
- Experience (with achievements)
- Education
- Technical skills by category
- Featured projects
- Languages
- Certifications

The CV is available at `/cv.pdf` and linked from the Hero section and Footer.

## Customization

### Adding a New Project

1. Add project images to `public/assets/`
2. Add project object to `projects` array in `src/data/portfolio.ts`
3. Set `featured: true` to show in Projects section

### Updating Styles

- Colors: Edit CSS custom properties in `src/index.css`
- Tailwind theme: Edit `tailwind.config.js`
- Component styles: Edit individual component files

### Adding a Section

1. Create component in `src/components/sections/`
2. Import and add to `App.tsx`
3. Add navigation item in `Header.tsx` and `Footer.tsx`

## Performance

- **Bundle size**: ~454 KB JS (140 KB gzipped), ~26 KB CSS (6 KB gzipped)
- **Lighthouse scores** (target): Performance 95+, Accessibility 100, SEO 100
- **Core Web Vitals**: Optimized for LCP, CLS, FID
- **Images**: SVG placeholders (replace with optimized WebP/AVIF for production)

## Accessibility

- Semantic HTML5 elements
- ARIA labels and roles
- Focus visible outlines
- Skip to main content link
- Reduced motion support (`prefers-reduced-motion`)
- Sufficient color contrast (WCAG AA)
- Keyboard navigable

## License

MIT License — feel free to use as a template for your own portfolio.

## Credits

- Design inspired by Apple's minimalist aesthetic
- Icons from [Lucide](https://lucide.dev/)
- Fonts: [Inter](https://rsms.me/inter/) + [JetBrains Mono](https://www.jetbrains.com/lp/mono/)
- Animations with [Framer Motion](https://www.framer.com/motion/)
