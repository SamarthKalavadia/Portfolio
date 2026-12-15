# Samarth Kalavadia — Developer Portfolio

Personal developer portfolio built with **Next.js 15**, **React 19**, **TypeScript**, **Tailwind CSS**, **GSAP**, **Lenis**, **Framer Motion**, and **Three.js**.

## Sections & Features

- **Hero & 3D Canvas** (`Hero`, `Hero3D`): Interactive 3D hero scene with scroll-driven motion.
- **Pinned Intro** (`IntroPinned`): GSAP ScrollTrigger pinned narrative sequence.
- **About & Engineering Pillars** (`About`, `StatCounter`): Overview of engineering background and key focus areas.
- **Selected Projects & Case Study Modal** (`Projects`, `ProjectCard`, `CaseStudyModal`): Project showcase with detailed case study drawer.
- **Featured Deep Dive** (`AutoShareShowcase`): Dedicated showcase for the AutoShare real-time auto-rickshaw ride-sharing mobile app.
- **Skills & Tech Stack** (`Skills`): Categorized skills across programming languages, mobile/backend, web technologies, and developer tools.
- **Experience & Education** (`Experience`): Academic and development timeline.
- **Interactive Stats** (`Stats`): Highlighted metrics and milestones.
- **Contact** (`Contact`, `ContactForm`): One-click email/phone copy and `mailto:` inquiry form.
- **Custom UX Polish**: Smooth scrolling (`SmoothScroll` with Lenis), custom desktop cursor (`CustomCursor`), responsive navigation (`Navbar`, `MobileMenu`), and custom `not-found` page.

## Tech Stack

- **Framework:** Next.js `^15.1.7` (App Router)
- **UI & Language:** React `^19.0.0`, TypeScript `^5.7.3`
- **Styling:** Tailwind CSS `^3.4.17`, `clsx`, `tailwind-merge`
- **Animations & 3D:** GSAP `^3.12.5`, Lenis `^1.1.20`, Framer Motion `^12.4.7`, Three.js `^0.173.0`
- **Icons:** Lucide React `^1.16.0`

## Repository Structure

```text
.
├── .gitattributes
├── .gitignore
├── LICENSE
├── README.md
└── Portfolio/                # Next.js application root
    ├── app/                  # App Router pages, layout, and global styles
    ├── components/           # UI and section components
    ├── data/                 # Portfolio content (personal, projects, skills, experience, stats)
    ├── lib/                  # Animation helpers and utility functions
    ├── next.config.mjs
    ├── package.json
    ├── postcss.config.mjs
    ├── tailwind.config.ts
    └── tsconfig.json
```

## Getting Started

### Prerequisites

- **Node.js** 18.18+ (or 20+ LTS)
- **npm**

### Local Development

```bash
cd Portfolio
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to view the site.

### Available Scripts (run inside `Portfolio/`)

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Next.js development server |
| `npm run build` | Create an optimized production build |
| `npm run start` | Serve the production build |
| `npm run lint` | Run Next.js ESLint checks |

> **Deployment Note (e.g., Vercel):** Since the Next.js project lives inside the `Portfolio/` directory, set the project **Root Directory** to `Portfolio` when importing this repository into Vercel or another hosting platform.

## Author

**Samarth Kalavadia**

- GitHub: [@SamarthKalavadia](https://github.com/SamarthKalavadia)
- LinkedIn: [Samarth Kalavadia](https://linkedin.com/in/samarth-kalavadia-722b0331a)
- Email: samarthkalavadia516@gmail.com

## License

This project is licensed under the [MIT License](LICENSE).
