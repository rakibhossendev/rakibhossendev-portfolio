export interface Project {
  id: string
  /** URL segment for the detail route: /projects/[slug] */
  slug: string
  title: string
  category?: string
  role?: string
  shortDescription: string
  fullDescription: string
  highlights?: string[]
  image: string
  gallery?: string[]
  technologies: string[]
  liveUrl?: string
  githubUrl?: string
  readmeUrl?: string
  featured: boolean
}

export type SkillProficiency =
  | "Experienced"
  | "Working Knowledge"
  | "Currently Exploring"

export interface Skill {
  name: string
  icon: string
  category: SkillCategory
  proficiency: SkillProficiency
  note?: string
}

export type SkillCategory =
  | "Languages"
  | "Backend Engineering"
  | "Databases & Data Engineering"
  | "Frontend Engineering"
  | "Payment & Auth Integrations"
  | "Tools & Infrastructure"

export interface ExperienceItem {
  id: string
  role: string
  context: string
  location: string
  summary: string
  highlights: string[]
  technologies: string[]
}

export interface EducationAchievementItem {
  id: string
  type: "Education" | "Achievement"
  title: string
  subtitle: string
  description: string
}

export interface Blog {
  id: string
  title: string
  excerpt: string
  coverImage?: string
  publishedAt: string
  url: string
  tags?: string[]
}

export interface PersonalInfo {
  name: string
  role: string
  headlineRole: string
  shortBio: string
  fullBio: string[]
  email: string
  github: string
  linkedin: string
  facebook: string
  resumePath: string
  profileImage: string
  location: string
}
