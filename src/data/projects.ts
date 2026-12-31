import type { Project } from "@/src/types"

/**
 * Single source of truth for project metadata.
 *
 * `shortDescription` is shown in the case-study cards. The detail route
 * `/projects/[slug]` pulls long-form documentation from each repository's
 * GitHub README — see `src/lib/github.ts`.
 */
export const projects: Project[] = [
  {
    id: "project-1",
    slug: "result-management-system",
    title: "RESULT MANAGEMENT SYSTEM",
    category: "Backend Architecture & RBAC",
    role: "Backend Architecture & Application Logic",
    shortDescription:
      "A Flask-based academic result management platform for polytechnic institutes with four role-based dashboards (Admin, Principal, Teacher, Student) managing departments, attendance, and exam marks.",
    fullDescription:
      "A Polytechnic result management system built with Flask and SQLAlchemy. It implements four user roles (Admin, Principal, Teacher, Student) and the administrative workflows for managing principals, teachers, departments, subjects, students, attendance, CGPA, and exam marks.",
    highlights: [
      "Four-tier Role-Based Access Control (Admin, Principal, Teacher, Student)",
      "Relational schema modeling with SQLAlchemy ORM & SQLite",
      "Automated CGPA, attendance, and subject-wise marks workflows",
    ],
    image: "/images/projects/result-management-system.png",
    technologies: ["Python", "Flask", "SQLAlchemy", "SQLite", "JavaScript", "CSS"],
    liveUrl: "https://result-management-system-theta.vercel.app/",
    githubUrl: "https://github.com/rakibhossendev/Result_Management_System.git",
    featured: true,
  },
  {
    id: "project-2",
    slug: "equipment-rental",
    title: "EQUIPMENT RENTAL PLATFORM",
    category: "Payments, Auth & Full-Stack System",
    role: "Full-Stack & Payment Integration",
    shortDescription:
      "A full-stack equipment rental platform built to streamline equipment discovery, authenticated booking, and online checkout with Stripe, Better Auth, OAuth 2.0, and MongoDB.",
    fullDescription:
      "A full-stack equipment rental platform engineered with Next.js, TypeScript, MongoDB, Better Auth with OAuth 2.0, and Stripe payment integration to make equipment rental accessible and reliable.",
    highlights: [
      "Stripe checkout integration for rental payment processing",
      "Authentication via Better Auth and OAuth 2.0",
      "MongoDB data persistence with Next.js App Router & TypeScript",
    ],
    image: "/images/projects/equipment-rental.png",
    technologies: [
      "Next.js",
      "TypeScript",
      "MongoDB",
      "better-auth",
      "Oauth 2",
      "stripe",
      "Tailwind CSS",
      "shadcn/ui",
    ],
    liveUrl: "https://equipment-rental-platform-ochre.vercel.app/",
    githubUrl: "https://github.com/rakibhossendev/equipment-rental-platform.git",
    featured: true,
  },
  {
    id: "project-3",
    slug: "social-event",
    title: "SOCIAL EVENT MANAGEMENT",
    category: "Community Platform & Auth",
    role: "Full-Stack Development",
    shortDescription:
      "A community-driven web platform to create, share, and join social events, backed by MongoDB and secured with Better Auth and OAuth 2.0.",
    fullDescription:
      "A social event management application built with Next.js, TypeScript, MongoDB, Better Auth, and OAuth 2.0, enabling users to create, discover, share, and join community events.",
    highlights: [
      "Authenticated event creation and participant management",
      "Better Auth + OAuth 2.0 identity integration",
      "MongoDB persistence with TypeScript & shadcn/ui",
    ],
    image: "/images/projects/social-event-management.png",
    technologies: [
      "Next.js",
      "TypeScript",
      "MongoDB",
      "better-auth",
      "Oauth 2",
      "Tailwind CSS",
      "shadcn/ui",
    ],
    liveUrl: "https://social-event-management-red.vercel.app/",
    githubUrl: "https://github.com/rakibhossendev/social-event-management-client.git",
    featured: true,
  },
  {
    id: "project-4",
    slug: "bangla-news",
    title: "BANGLA NEWS",
    category: "Content Publishing & Persistence",
    role: "Full-Stack Development",
    shortDescription:
      "A Bangla-language news publishing platform engineered with Next.js and TypeScript, backed by MongoDB for article storage and Better Auth for user authentication.",
    fullDescription:
      "Bangla News is a news website built with Next.js, TypeScript, and Tailwind CSS. Authentication runs through Better Auth with a MongoDB adapter, and article content is stored in MongoDB.",
    highlights: [
      "Better Auth configured with MongoDB database adapter",
      "Structured article storage and retrieval in MongoDB",
      "Server-rendered Bangla editorial reading experience",
    ],
    image: "/images/projects/bangla-news.png",
    technologies: ["Next.js", "TypeScript", "MongoDB", "better-auth", "Tailwind CSS"],
    liveUrl: "https://bangla-news-ebon.vercel.app/",
    githubUrl: "https://github.com/rakibhossendev/bangla-news.git",
    featured: true,
  },
  {
    id: "project-5",
    slug: "bazar-dor",
    title: "BAZAR DOR",
    category: "Real-Time Data & Price Aggregation",
    role: "Full-Stack & Data Aggregation",
    shortDescription:
      "A real-time market price tracker comparing everyday commodities across local markets—computing minimum, maximum, and average prices with trend insights.",
    fullDescription:
      "Bazar-Dor helps users track market prices of everyday products across local markets. It compares prices and surfaces minimum, maximum, and average prices, price trends, and demand insights.",
    highlights: [
      "Cross-market min, max, and average price aggregation",
      "MongoDB data model for commodity & market records",
      "Authenticated submissions via Better Auth",
    ],
    image: "/images/projects/bazar-dor.png",
    technologies: ["Next.js", "TypeScript", "MongoDB", "better-auth", "Tailwind CSS"],
    liveUrl: "https://bazar-dor-five.vercel.app/",
    githubUrl: "https://github.com/rakibhossendev/bazar-dor.git",
    featured: true,
  },
]
