"use client"

import { useState } from "react"
import { skills } from "@/src/data/skills"
import { SkillCard } from "@/src/components/cards/SkillCard"
import { SectionHeader } from "@/src/components/ui/SectionHeader"
import { Reveal } from "@/src/components/animations/Reveal"
import type { SkillCategory } from "@/src/types"
import { cn } from "@/src/lib/utils"

const categories: SkillCategory[] = [
  "Languages",
  "Backend Engineering",
  "Databases & Data Engineering",
  "Payment & Auth Integrations",
  "Frontend Engineering",
  "Tools & Infrastructure",
]

export function Skills() {
  const [activeCategory, setActiveCategory] = useState<SkillCategory | "All">(
    "All"
  )

  const displayedSkills =
    activeCategory === "All"
      ? skills
      : skills.filter((s) => s.category === activeCategory)

  const tabs: Array<SkillCategory | "All"> = ["All", ...categories]

  return (
    <section
      id="skills"
      className="section-padding border-t border-[var(--border-subtle)] bg-[var(--bg)]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeader
            eyebrow="Technical Skills"
            title="Technologies & Architecture"
            description="Languages, backend frameworks, databases including MongoDB and MongoDB Atlas, and infrastructure tools I use to build full-stack systems."
          />
        </Reveal>

        {/* Category Filter Tabs */}
        <Reveal className="mt-8 flex flex-wrap gap-2">
          {tabs.map((tab) => {
            const isActive = activeCategory === tab
            const count =
              tab === "All"
                ? skills.length
                : skills.filter((s) => s.category === tab).length

            return (
              <button
                key={tab}
                onClick={() => setActiveCategory(tab)}
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors",
                  isActive
                    ? "border-[var(--brand-accent)] bg-[var(--brand-secondary)] text-[var(--brand-accent-hover)]"
                    : "border-[var(--border-subtle)] bg-[var(--bg)] text-[var(--text-secondary)] hover:border-[var(--text-primary)]/30 hover:text-[var(--text-primary)]"
                )}
                aria-pressed={isActive}
              >
                <span>{tab === "All" ? "All Skills" : tab}</span>
                <span className="opacity-70">({count})</span>
              </button>
            )
          })}
        </Reveal>

        {/* Skills Grid */}
        <div className="mt-8 grid grid-cols-1 gap-3.5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {displayedSkills.map((skill, i) => (
            <Reveal key={skill.name} delay={Math.min(i * 25, 200)}>
              <SkillCard skill={skill} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
