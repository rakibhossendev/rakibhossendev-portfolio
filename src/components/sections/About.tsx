"use client"

import Image from "next/image"
import { MapPin, Server, Database, ShieldCheck } from "lucide-react"
import { personal } from "@/src/data/personal"
import { SectionHeader } from "@/src/components/ui/SectionHeader"
import { Reveal } from "@/src/components/animations/Reveal"

const focusAreas = [
  {
    icon: Server,
    title: "Backend Architecture",
    description:
      "Designing reliable server logic, REST APIs, and role-based workflows using Node.js, Express.js, and Flask.",
  },
  {
    icon: Database,
    title: "Database Engineering",
    description:
      "Modeling relational and document schemas with MongoDB, MongoDB Atlas, MySQL, SQLite, and SQLAlchemy.",
  },
  {
    icon: ShieldCheck,
    title: "Auth & Integrations",
    description:
      "Implementing Better Auth, OAuth 2.0, role-based access control, and Stripe checkout integrations.",
  },
]

export function About() {
  return (
    <section
      id="about"
      className="section-padding border-t border-[var(--border-subtle)] bg-[var(--bg-secondary)]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeader eyebrow="About Me" title="Background & Focus" />
        </Reveal>

        <div className="mt-12 grid gap-10 lg:grid-cols-12 lg:items-start lg:gap-14">
          {/* Single Personal Portrait */}
          <Reveal direction="left" className="lg:col-span-4">
            <div className="mx-auto max-w-xs overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg)] p-2 shadow-xs lg:mx-0">
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl bg-[var(--bg-secondary)]">
                <Image
                  src={personal.profileImage}
                  alt={`${personal.name} — ${personal.role}`}
                  fill
                  sizes="(max-width: 1024px) 100vw, 320px"
                  className="object-cover object-center"
                  priority
                />
              </div>
              <div className="flex items-center justify-between px-2 pt-3 pb-1">
                <div>
                  <p className="font-heading text-sm font-bold text-[var(--text-primary)]">
                    {personal.name}
                  </p>
                  <p className="text-xs text-[var(--text-secondary)]">
                    {personal.role}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1 rounded-full bg-[var(--brand-secondary)] px-2.5 py-1 text-[11px] font-medium text-[var(--brand-accent-hover)]">
                  <MapPin className="h-3 w-3" />
                  {personal.location}
                </span>
              </div>
            </div>
          </Reveal>

          {/* Bio & Focus */}
          <Reveal direction="right" className="lg:col-span-8">
            <div className="flex flex-col gap-4">
              {personal.fullBio.map((paragraph, i) => (
                <p
                  key={i}
                  className={
                    i === 0
                      ? "text-base font-medium leading-relaxed text-[var(--text-primary)] sm:text-lg"
                      : "text-base leading-relaxed text-[var(--text-secondary)]"
                  }
                >
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              {focusAreas.map(({ icon: Icon, title, description }) => (
                <div
                  key={title}
                  className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg)] p-4 transition-colors hover:border-[var(--brand-accent)]"
                >
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--brand-secondary)] text-[var(--brand-accent)]">
                    <Icon className="h-4 w-4" />
                  </div>
                  <h3 className="mt-3 font-heading text-sm font-bold text-[var(--text-primary)]">
                    {title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                    {description}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
