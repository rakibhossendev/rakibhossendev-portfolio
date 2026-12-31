"use client"

import { projects } from "@/src/data/projects"
import { ProjectCard } from "@/src/components/cards/ProjectCard"
import { SectionHeader } from "@/src/components/ui/SectionHeader"
import { Reveal } from "@/src/components/animations/Reveal"

export function Projects() {
  const flagshipProjects = projects.slice(0, 2)
  const additionalProjects = projects.slice(2)

  return (
    <section
      id="projects"
      className="section-padding border-t border-[var(--border-subtle)] bg-[var(--bg-secondary)]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeader
            eyebrow="Projects"
            title="Featured Work"
            description="Real-world full-stack and backend projects. Open any project to read its full GitHub README documentation, architecture diagrams, and setup instructions."
          />
        </Reveal>

        <div className="mt-10 flex flex-col gap-8">
          {flagshipProjects.map((project, i) => (
            <Reveal key={project.id} delay={i * 70}>
              <ProjectCard project={project} index={i} variant="featured" />
            </Reveal>
          ))}
        </div>

        {additionalProjects.length > 0 && (
          <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {additionalProjects.map((project, i) => (
              <Reveal
                key={project.id}
                delay={Math.min(i * 60, 220)}
                className="h-full"
              >
                <ProjectCard
                  project={project}
                  index={flagshipProjects.length + i}
                  variant="compact"
                />
              </Reveal>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
