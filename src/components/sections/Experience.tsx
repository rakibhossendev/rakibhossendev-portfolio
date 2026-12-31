"use client"

import { Briefcase, MapPin, CheckCircle2 } from "lucide-react"
import { experiences } from "@/src/data/experience"
import { SectionHeader } from "@/src/components/ui/SectionHeader"
import { Reveal } from "@/src/components/animations/Reveal"
import { TechIcon } from "@/src/components/ui/TechIcon"

export function Experience() {
  return (
    <section
      id="experience"
      className="section-padding border-t border-[var(--border-subtle)] bg-[var(--bg)]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeader
            eyebrow="Experience"
            title="Engineering Experience"
            description="Practical backend and full-stack software development across academic platforms and deployed web applications."
            icon={<Briefcase className="h-3.5 w-3.5" />}
          />
        </Reveal>

        <div className="mt-10 flex flex-col gap-6">
          {experiences.map((exp, i) => (
            <Reveal key={exp.id} delay={i * 70}>
              <article className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg)] p-6 shadow-xs transition-colors hover:border-[var(--brand-accent)]/60 sm:p-8">
                <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-start">
                  <div>
                    <h3 className="font-heading text-xl font-bold text-[var(--text-primary)]">
                      {exp.role}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-[var(--brand-accent-hover)]">
                      {exp.context}
                    </p>
                  </div>
                  <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-[var(--bg-secondary)] px-3 py-1 text-xs font-medium text-[var(--text-secondary)]">
                    <MapPin className="h-3.5 w-3.5 text-[var(--brand-accent)]" />
                    {exp.location}
                  </span>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
                  {exp.summary}
                </p>

                <ul className="mt-5 space-y-2 border-t border-[var(--border-subtle)] pt-4">
                  {exp.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-[var(--text-secondary)]"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--brand-accent)]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-5 flex flex-wrap gap-1.5">
                  {exp.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-2.5 py-1 text-xs font-medium text-[var(--text-primary)]"
                    >
                      <TechIcon name={tech} className="h-3.5 w-3.5" />
                      {tech}
                    </span>
                  ))}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
