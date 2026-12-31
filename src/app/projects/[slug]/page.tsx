import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"
import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  BookOpen,
  Layers,
  CheckCircle2,
} from "lucide-react"
import { GithubIcon } from "@/src/components/ui/SocialIcons"
import { TechIcon } from "@/src/components/ui/TechIcon"
import { Readme } from "@/src/components/projects/Readme"
import { ReadmeUnavailable } from "@/src/components/projects/ReadmeUnavailable"
import { projects } from "@/src/data/projects"
import { getAdjacentProjects, getProjectBySlug } from "@/src/lib/projects"
import { getProjectReadme, parseRepo } from "@/src/lib/github"
import { extractHeadings, stripLeadingH1 } from "@/src/lib/markdown"

interface ProjectDetailProps {
  params: Promise<{ slug: string }>
}

export const revalidate = 300

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }))
}

export async function generateMetadata({
  params,
}: ProjectDetailProps): Promise<Metadata> {
  const { slug } = await params
  const project = getProjectBySlug(slug)
  if (!project) return { title: "Project not found" }

  return {
    title: project.title,
    description: project.shortDescription,
    keywords: project.technologies,
    openGraph: {
      type: "article",
      title: project.title,
      description: project.shortDescription,
      images: [{ url: project.image }],
    },
    twitter: {
      card: "summary_large_image",
      title: project.title,
      description: project.shortDescription,
    },
  }
}

export default async function ProjectDetailPage({ params }: ProjectDetailProps) {
  const { slug } = await params
  const project = getProjectBySlug(slug)
  if (!project) notFound()

  const repo = parseRepo(project.githubUrl)
  const readme = await getProjectReadme({
    githubUrl: project.githubUrl,
    readmeUrl: project.readmeUrl,
  })

  const { prev, next } = getAdjacentProjects(slug)

  const readmeReady = readme?.status === "ok" && !!readme.markdown
  const markdown = readmeReady ? stripLeadingH1(readme!.markdown!) : ""
  const headings = readmeReady ? extractHeadings(markdown) : []
  const toc = headings.filter((heading) => heading.level <= 3)

  const readmeUrl =
    readme?.htmlUrl ??
    (project.githubUrl
      ? `${project.githubUrl.replace(/\.git$/, "")}/blob/main/README.md`
      : "")

  return (
    <div className="mx-auto w-full max-w-6xl px-4 pb-20 sm:px-6 lg:px-8">
      {/* Breadcrumb */}
      <nav
        aria-label="Breadcrumb"
        className="flex flex-wrap items-center gap-2 text-xs text-[var(--text-secondary)] sm:text-sm"
      >
        <Link
          href="/#projects"
          className="inline-flex items-center gap-1.5 font-medium transition-colors hover:text-[var(--brand-accent-hover)]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          All projects
        </Link>
        <span aria-hidden="true" className="text-[var(--text-muted)]">
          /
        </span>
        <span aria-current="page" className="font-semibold text-[var(--text-primary)]">
          {project.title}
        </span>
      </nav>

      <div className="mt-8 grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Main column */}
        <div className="min-w-0 lg:col-span-8">
          <header className="border-b border-[var(--border-subtle)] pb-8">
            <div className="flex flex-wrap gap-1.5">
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

            <h1 className="mt-5 font-heading text-3xl font-extrabold leading-tight tracking-tight text-[var(--text-primary)] sm:text-4xl">
              {project.title}
            </h1>

            <p className="mt-3 max-w-3xl text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
              {project.shortDescription}
            </p>

            {project.highlights && project.highlights.length > 0 && (
              <ul className="mt-5 space-y-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-4">
                {project.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2 text-sm text-[var(--text-secondary)]"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--brand-accent)]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            )}
          </header>

          {/* Screenshot */}
          <div className="mt-8 overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)]">
            <div className="relative aspect-[16/10] w-full">
              <Image
                src={project.image}
                alt={`${project.title} preview`}
                fill
                sizes="(max-width: 1024px) 100vw, 66vw"
                className="object-cover object-top"
              />
            </div>
          </div>

          {/* README content */}
          <div className="mt-10">
            {readmeReady && repo ? (
              <Readme markdown={markdown} repo={repo} branch={readme!.branch} />
            ) : (
              <ReadmeUnavailable
                status={readme?.status ?? "not-found"}
                readmeUrl={readmeUrl}
                repoUrl={project.githubUrl}
                description={project.fullDescription}
              />
            )}
          </div>

          {/* Back to projects */}
          <div className="mt-14 border-t border-[var(--border-subtle)] pt-8">
            <Link
              href="/#projects"
              className="group inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)] transition-colors hover:text-[var(--brand-accent-hover)]"
            >
              <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
              Back to projects
            </Link>
          </div>

          {/* Previous / next project */}
          <nav
            aria-label="Project pagination"
            className="mt-8 grid gap-4 sm:grid-cols-2"
          >
            {prev ? (
              <Link
                href={`/projects/${prev.slug}`}
                rel="prev"
                className="group flex flex-col gap-1 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg)] p-5 transition-colors hover:border-[var(--brand-accent)]"
              >
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
                  <ChevronLeft className="h-3.5 w-3.5" />
                  Previous
                </span>
                <span className="text-sm font-bold text-[var(--text-primary)] transition-colors group-hover:text-[var(--brand-accent-hover)]">
                  {prev.title}
                </span>
              </Link>
            ) : (
              <span aria-hidden="true" />
            )}
            {next ? (
              <Link
                href={`/projects/${next.slug}`}
                rel="next"
                className="group flex flex-col items-end gap-1 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg)] p-5 text-right transition-colors hover:border-[var(--brand-accent)]"
              >
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
                  Next
                  <ChevronRight className="h-3.5 w-3.5" />
                </span>
                <span className="text-sm font-bold text-[var(--text-primary)] transition-colors group-hover:text-[var(--brand-accent-hover)]">
                  {next.title}
                </span>
              </Link>
            ) : null}
          </nav>
        </div>

        {/* Sidebar */}
        <aside className="flex w-full flex-col gap-6 lg:col-span-4 lg:sticky lg:top-24">
          <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-6">
            <h2 className="border-b border-[var(--border-subtle)] pb-3 text-xs font-bold uppercase tracking-wider text-[var(--text-primary)]">
              Project Info
            </h2>

            <dl className="mt-4 flex flex-col gap-3 text-xs text-[var(--text-secondary)]">
              <div className="flex justify-between border-b border-[var(--border-subtle)] pb-2">
                <dt>Repository</dt>
                <dd className="font-semibold text-[var(--text-primary)]">Public</dd>
              </div>
              <div className="flex justify-between border-b border-[var(--border-subtle)] pb-2">
                <dt>README Branch</dt>
                <dd className="font-semibold text-[var(--text-primary)]">
                  {readmeReady ? readme!.branch : "Unavailable"}
                </dd>
              </div>
              <div className="flex justify-between pb-1">
                <dt>Stack</dt>
                <dd className="font-semibold text-[var(--text-primary)]">
                  {project.technologies.length} technologies
                </dd>
              </div>
            </dl>

            <div className="mt-5 flex flex-col gap-2.5">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[var(--brand-accent)] px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[var(--brand-accent-hover)]"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                  Live Preview
                </a>
              )}
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg)] px-5 py-2.5 text-xs font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--brand-accent)]"
                >
                  <GithubIcon className="h-3.5 w-3.5" />
                  View Repository
                </a>
              )}
              {readmeUrl && readmeReady && (
                <a
                  href={readmeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl px-5 py-2 text-xs font-medium text-[var(--text-secondary)] transition-colors hover:text-[var(--brand-accent-hover)]"
                >
                  <BookOpen className="h-3.5 w-3.5" />
                  View README on GitHub
                </a>
              )}
            </div>
          </div>

          {toc.length > 0 && (
            <nav
              aria-label="Documentation index"
              className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-6"
            >
              <h2 className="border-b border-[var(--border-subtle)] pb-3 text-xs font-bold uppercase tracking-wider text-[var(--text-primary)]">
                <span className="mr-2 inline-flex align-middle">
                  <Layers className="h-3.5 w-3.5 text-[var(--brand-accent)]" />
                </span>
                Documentation Index
              </h2>
              <ul className="mt-4 max-h-72 space-y-2 overflow-y-auto pr-1 text-xs">
                {toc.map((heading) => (
                  <li key={heading.id}>
                    <a
                      href={`#${heading.id}`}
                      className={
                        heading.level === 3
                          ? "block pl-4 leading-normal text-[var(--text-secondary)] transition-colors hover:text-[var(--brand-accent-hover)]"
                          : "block font-medium leading-normal text-[var(--text-primary)] transition-colors hover:text-[var(--brand-accent-hover)]"
                      }
                    >
                      {heading.text}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          )}
        </aside>
      </div>
    </div>
  )
}
