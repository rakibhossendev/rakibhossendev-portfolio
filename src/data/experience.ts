import type { EducationAchievementItem, ExperienceItem } from "@/src/types"

export const experiences: ExperienceItem[] = [
  {
    id: "exp-rms",
    role: "Backend Architecture & Application Logic Contributor",
    context: "Result Management System — Polytechnic Institutes",
    location: "Bangladesh",
    summary:
      "Contributed to the backend architecture and core application logic of an academic result management platform built for Diploma Engineering students and polytechnic institutes.",
    highlights: [
      "Implemented four-tier Role-Based Access Control (Admin, Principal, Teacher, Student) with distinct administrative and academic workflows.",
      "Designed relational data management for student records, departments, subjects, attendance, exam marks, and CGPA calculation.",
      "Ensured reliable data flow and communication across modules using Python, Flask, SQLAlchemy, and SQLite.",
    ],
    technologies: ["Python", "Flask", "SQLAlchemy", "SQLite", "JavaScript"],
  },
  {
    id: "exp-fullstack",
    role: "Full Stack Web Developer (Project-Based Engineering)",
    context: "Real-World Web Platforms & Production Deployments",
    location: "Bangladesh",
    summary:
      "Designed, built, and deployed multiple full-stack web applications covering equipment rental, community event management, Bangla news publishing, and real-time market price tracking.",
    highlights: [
      "Engineered authentication and session security with Better Auth, MongoDB adapters, and OAuth 2.0.",
      "Integrated Stripe checkout flows for equipment rental transactions alongside MongoDB & MongoDB Atlas persistence.",
      "Built responsive, accessible frontends with Next.js, TypeScript, React, Tailwind CSS, and shadcn/ui deployed on Vercel.",
    ],
    technologies: [
      "Next.js",
      "TypeScript",
      "Node.js",
      "MongoDB",
      "Better Auth",
      "Stripe",
    ],
  },
]

export const educationAndAchievements: EducationAchievementItem[] = [
  {
    id: "edu-diploma",
    type: "Education",
    title: "Diploma in Engineering",
    subtitle: "Bangladesh — Technical & Software Focus",
    description:
      "Pursuing practical engineering education in Bangladesh while applying software architecture, database design, and full-stack web development to real academic and community needs.",
  },
  {
    id: "ach-rms",
    type: "Achievement",
    title: "Result Management System Architecture",
    subtitle: "Academic Platform for Diploma Engineering Students",
    description:
      "Contributed backend architecture, role-based access control, and academic record management (marks, CGPA, attendance) to simplify result workflows for polytechnic institutes.",
  },
  {
    id: "ach-shipped",
    type: "Achievement",
    title: "5 Shipped Full-Stack Applications",
    subtitle: "Open-Source Repositories & Live Vercel Deployments",
    description:
      "Built and deployed five end-to-end web applications spanning Python/Flask and Next.js/TypeScript stacks, complete with authentication, database persistence, and payment integration.",
  },
]
