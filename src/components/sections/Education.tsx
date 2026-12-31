"use client"

import { Award, GraduationCap } from "lucide-react"
import { educationAndAchievements } from "@/src/data/experience"
import { SectionHeader } from "@/src/components/ui/SectionHeader"
import { Reveal } from "@/src/components/animations/Reveal"

export function Education() {
  return (
    <section
      id="education"
      className="section-padding border-t border-[var(--border-subtle)] bg-[var(--bg-secondary)]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeader
            eyebrow="Education & Achievements"
            title="Academic & Key Milestones"
            description="Foundational engineering education alongside key contributions and shipped software milestones."
          />
        </Reveal>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {educationAndAchievements.map((item, i) => {
            const Icon = item.type === "Education" ? GraduationCap : Award
            return (
              <Reveal key={item.id} delay={i * 70} className="h-full">
                <article className="flex h-full flex-col rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg)] p-6 shadow-xs transition-colors hover:border-[var(--brand-accent)]/60">
                  <div className="flex items-center justify-between">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--brand-secondary)] text-[var(--brand-accent)]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-2.5 py-0.5 text-[11px] font-semibold text-[var(--text-secondary)]">
                      {item.type}
                    </span>
                  </div>

                  <h3 className="mt-5 font-heading text-lg font-bold text-[var(--text-primary)]">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-xs font-medium text-[var(--brand-accent-hover)]">
                    {item.subtitle}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {item.description}
                  </p>
                </article>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
