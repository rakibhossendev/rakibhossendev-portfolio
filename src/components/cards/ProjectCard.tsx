"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { ArrowRight, ExternalLink, ImageOff, CheckCircle2 } from "lucide-react"
import { GithubIcon } from "@/src/components/ui/SocialIcons"
import { TechIcon } from "@/src/components/ui/TechIcon"
import type { Project } from "@/src/types"
import { cn } from "@/src/lib/utils"

interface ProjectCardProps {
  project: Project
  index: number
  variant?: "featured" | "compact"
}

export function ProjectCard({
  project,
  index,
  variant = "compact",
}: ProjectCardProps) {
  const [imgError, setImgError] = useState(false)
  const isReversed = variant === "featured" && index % 2 === 1

  if (variant === "featured") {
    return (
      <article className="group grid overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg)] shadow-xs transition-all duration-200 hover:border-[var(--brand-accent)]/60 hover:shadow-md lg:grid-cols-12">
        {/* Screenshot */}
        <div
          className={cn(
            "relative aspect-[16/10] w-full overflow-hidden bg-[var(--bg-secondary)] lg:col-span-6 lg:aspect-auto lg:min-h-[320px]",
            isReversed && "lg:order-2"
          )}
        >
          {!imgError ? (
            <Image
              src={project.image}
              alt={`${project.title} screenshot`}
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.02]"
              onError={() => setImgError(true)}
            />
          ) : (
            <div className="flex h-full items-center justify-center text-[var(--text-secondary)]">
              <ImageOff className="h-8 w-8" />
            </div>
          )}
        </div>

        {/* Details */}
        <div
          className={cn(
            "flex flex-col justify-between p-6 sm:p-8 lg:col-span-6",
            isReversed && "lg:order-1"
          )}
        >
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-[var(--brand-secondary)] px-3 py-0.5 text-xs font-semibold text-[var(--brand-accent-hover)]">
                {project.category ?? "Full-Stack Project"}
              </span>
              {project.role && (
                <span className="text-xs text-[var(--text-secondary)]">
                  {project.role}
                </span>
              )}
            </div>

            <h3 className="mt-3 font-heading text-2xl font-bold tracking-tight text-[var(--text-primary)]">
              {project.title}
            </h3>

            <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
              {project.shortDescription}
            </p>

            {project.highlights && project.highlights.length > 0 && (
              <ul className="mt-4 space-y-1.5 border-t border-[var(--border-subtle)] pt-4">
                {project.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2 text-xs leading-relaxed text-[var(--text-secondary)] sm:text-sm"
                  >
                    <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--brand-accent)]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            )}

            <div className="mt-5 flex flex-wrap gap-1.5">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-2.5 py-1 text-xs font-medium text-[var(--text-primary)]"
                >
                  <TechIcon name={tech} className="h-3.5 w-3.5" />
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-2.5 border-t border-[var(--border-subtle)] pt-5">
            <Link
              href={`/projects/${project.slug}`}
              data-cursor-label="Inspect"
              className="group/btn inline-flex items-center gap-1.5 rounded-xl bg-[var(--brand-accent)] px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[var(--brand-accent-hover)]"
            >
              Read README &amp; Details
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover/btn:translate-x-0.5" />
            </Link>

            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg)] px-3.5 py-2.5 text-xs font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--brand-accent)]"
              >
                <ExternalLink className="h-3.5 w-3.5 text-[var(--brand-accent)]" />
                Live Demo
              </a>
            )}

            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg)] px-3.5 py-2.5 text-xs font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--brand-accent)]"
              >
                <GithubIcon className="h-3.5 w-3.5" />
                GitHub
              </a>
            )}
          </div>
        </div>
      </article>
    )
  }

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg)] shadow-xs transition-all duration-200 hover:border-[var(--brand-accent)]/60 hover:shadow-md">
      <div className="relative aspect-[16/10] w-full shrink-0 overflow-hidden bg-[var(--bg-secondary)]">
        {!imgError ? (
          <Image
            src={project.image}
            alt={`${project.title} screenshot`}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
            onError={() => setImgError(true)}
          />
        ) : (
          <div className="flex h-full items-center justify-center text-[var(--text-secondary)]">
            <ImageOff className="h-7 w-7" />
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col p-5">
        <span className="w-fit rounded-full bg-[var(--brand-secondary)] px-2.5 py-0.5 text-[11px] font-semibold text-[var(--brand-accent-hover)]">
          {project.category ?? "Full-Stack Project"}
        </span>
        <h3 className="mt-2.5 font-heading text-lg font-bold tracking-tight text-[var(--text-primary)]">
          {project.title}
        </h3>
        <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-[var(--text-secondary)]">
          {project.shortDescription}
        </p>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.technologies.slice(0, 4).map((tech) => (
            <span
              key={tech}
              className="inline-flex items-center gap-1 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-2 py-0.5 text-[11px] font-medium text-[var(--text-primary)]"
            >
              <TechIcon name={tech} className="h-3 w-3" />
              {tech}
            </span>
          ))}
          {project.technologies.length > 4 && (
            <span className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-2 py-0.5 text-[11px] text-[var(--text-secondary)]">
              +{project.technologies.length - 4}
            </span>
          )}
        </div>

        <div className="mt-auto flex items-center gap-2 border-t border-[var(--border-subtle)] pt-4 mt-5">
          <Link
            href={`/projects/${project.slug}`}
            data-cursor-label="Inspect"
            className="group/more inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-[var(--brand-accent)] px-3 py-2 text-xs font-semibold text-white transition-colors hover:bg-[var(--brand-accent-hover)]"
          >
            Details
            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover/more:translate-x-0.5" />
          </Link>

          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Live demo of ${project.title}`}
              className="inline-flex items-center gap-1 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg)] px-2.5 py-2 text-xs font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--brand-accent)]"
            >
              <ExternalLink className="h-3.5 w-3.5 text-[var(--brand-accent)]" />
              Demo
            </a>
          )}

          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${project.title} source code on GitHub`}
              className="inline-flex items-center gap-1 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg)] px-2.5 py-2 text-xs font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--brand-accent)]"
            >
              <GithubIcon className="h-3.5 w-3.5" />
              Code
            </a>
          )}
        </div>
      </div>
    </article>
  )
}
