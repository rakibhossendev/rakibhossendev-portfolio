# Rakib Hossen — Software Engineer Portfolio

A clean, minimalistic software engineer portfolio built with Next.js 16 (App Router), React 19, TypeScript, and Tailwind CSS v4.

## Overview

- **Minimalistic Light Design**: Pure white (`#FFFFFF`) primary background, near-black (`#18181B`) typography, soft gray (`#71717A`) secondary text, light gray (`#E4E4E7`) borders, and restrained pink (`#EC4899` / `#FCE7F3`) accents.
- **Complete Content Preservation**: Preserves all personal details, biography, social links, 5 shipped projects, and technical skills—expanded with **MongoDB** and **MongoDB Atlas** alongside relational and NoSQL databases.
- **Live GitHub README Documentation**: Each project detail route (`/projects/[slug]`) fetches and renders the repository's live `README.md` from GitHub with syntax highlighting and Mermaid diagram rendering.

## Technologies Used

- **Framework**: Next.js 16.4.0 (App Router, SSG + ISR), React 19.3.0, TypeScript 5
- **Styling**: Tailwind CSS v4, `@base-ui/react`, `lucide-react`, `simple-icons`
- **Markdown & Diagrams**: `react-markdown`, `remark-gfm`, `prism-react-renderer`, `mermaid`
- **Animations**: `motion` (`motion/react` — Motion for React). *(Note: Remotion is not installed in this repository; `motion` is used for interactive UI animations.)*

## Project Structure

```text
src/
├── app/
│   ├── globals.css                 # White + pink design tokens & Markdown article styles
│   ├── layout.tsx                  # Root layout, Google Fonts (Inter, Montserrat, JetBrains Mono), SEO metadata
│   ├── page.tsx                    # Homepage entry rendering PortfolioClient
│   ├── not-found.tsx               # Global 404 page
│   └── projects/[slug]/
│       ├── layout.tsx              # Detail page chrome (Navbar + Footer)
│       ├── page.tsx                # SSG/ISR project case study + live GitHub README
│       ├── loading.tsx             # Route skeleton
│       └── not-found.tsx           # Project 404 page
├── components/
│   ├── PortfolioClient.tsx         # Root client wrapper with MotionConfig & IntroLoader
│   ├── animations/
│   │   ├── IntroLoader.tsx         # Fast, session-gated initial loader (respects reduced motion)
│   │   ├── Reveal.tsx              # Scroll-triggered section/card reveal using motion/react
│   │   └── CustomCursor.tsx        # Fine-pointer custom cursor
│   ├── layout/
│   │   ├── Navbar.tsx              # Responsive sticky navbar with active section pill
│   │   └── Footer.tsx              # Footer with social links
│   ├── projects/
│   │   ├── Readme.tsx              # Server-side GFM Markdown renderer
│   │   ├── CodeBlock.tsx           # Client-side Prism syntax highlighter with copy button
│   │   ├── MermaidDiagram.tsx      # Client-side Mermaid SVG diagram renderer with fallback
│   │   ├── ReadmeSkeleton.tsx      # Loading state
│   │   └── ReadmeUnavailable.tsx   # Graceful fallback for missing/rate-limited READMEs
│   ├── sections/
│   │   ├── Hero.tsx                # Introduction & primary CTAs
│   │   ├── About.tsx               # Single-portrait biography & focus areas
│   │   ├── Skills.tsx              # Filterable skills matrix (including MongoDB & MongoDB Atlas)
│   │   ├── Projects.tsx            # Featured & grid project showcase
│   │   ├── Experience.tsx          # Engineering experience
│   │   ├── Education.tsx           # Education & key achievements
│   │   └── Contact.tsx             # Direct channels & mailto draft form
│   └── ui/                         # SectionHeader, SocialIcons, TechIcon
├── data/
│   ├── personal.ts                 # Personal profile, bio & links
│   ├── skills.ts                   # Categorized skills & proficiency levels
│   ├── projects.ts                 # Project metadata & highlights
│   └── experience.ts               # Experience, education & achievements
└── lib/
    ├── github.ts                   # Server-side GitHub README fetcher with ISR & fallback
    ├── markdown.ts                 # Heading extraction, slugger & node text helpers
    └── projects.ts                 # Project selectors
```

## Markdown & Mermaid Rendering Architecture

- **Markdown Parsing (`src/components/projects/Readme.tsx`)**: Uses `react-markdown` with `remark-gfm` to render headings (with TOC-synced IDs), nested lists, tables, blockquotes, inline code, links (resolving relative GitHub blob paths), and images (resolving relative `raw.githubusercontent.com` URLs).
- **Syntax Highlighting (`src/components/projects/CodeBlock.tsx`)**: Normal fenced code blocks are highlighted with `prism-react-renderer` (`themes.github`) and include a language badge and one-click copy button.
- **Mermaid Diagrams (`src/components/projects/MermaidDiagram.tsx`)**: Fenced blocks with `language-mermaid` are routed to `MermaidDiagram`, which dynamically imports `mermaid`, initializes a clean white-and-pink theme, renders responsive horizontally scrollable SVGs (supporting flowcharts, sequence, class, ER, state, and architecture diagrams), provides a source toggle, and falls back gracefully if a diagram fails to parse.

## Animation Implementation

- Interactive UI animations are powered by `motion` (`motion/react`), wrapped in `<MotionConfig reducedMotion="user">` in `PortfolioClient.tsx` so OS `prefers-reduced-motion` preferences are respected automatically.
- `IntroLoader` runs a brief, session-gated progress indicator (`~700ms`) and exits cleanly without blocking navigation.
- `Reveal` animates sections and cards once on scroll (`viewport={{ once: true, amount: 0.12 }}`).
- `Navbar` uses `layoutId="nav-active-pill"` for smooth active-section indicator transitions.

## Running Locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Verification, Build & Deployment

```bash
npm run lint        # ESLint check
npm run typecheck   # TypeScript check
npm run build       # Production Next.js build
npm run start       # Start production server
```

Deploy directly to **Vercel** by connecting the GitHub repository; optional `GITHUB_TOKEN` can be configured in environment variables to raise GitHub API rate limits during ISR README fetching.
