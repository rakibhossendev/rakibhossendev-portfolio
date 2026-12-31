"use client"

import { useCallback } from "react"
import { ArrowRight, Mail, MapPin, Download } from "lucide-react"
import { motion } from "motion/react"
import { GithubIcon, LinkedinIcon } from "@/src/components/ui/SocialIcons"
import { personal } from "@/src/data/personal"

export function Hero() {
  const handleScroll = useCallback((id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" })
  }, [])

  return (
    <section
      id="home"
      className="relative flex min-h-[88vh] items-center bg-[var(--bg)] pt-24 pb-16"
      aria-label="Hero section"
    >
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="mb-6 flex flex-wrap items-center gap-3"
          >
            <span className="inline-flex items-center gap-2 rounded-full bg-[var(--brand-secondary)] px-3.5 py-1 text-xs font-semibold text-[var(--brand-accent-hover)]">
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--brand-accent)]" />
              {personal.role}
            </span>
            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--text-secondary)]">
              <MapPin className="h-3.5 w-3.5 text-[var(--brand-accent)]" />
              {personal.location}
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
            className="font-heading text-4xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-6xl"
          >
            Hi, I&apos;m{" "}
            <span className="text-[var(--brand-accent)]">{personal.name}</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
            className="mt-5 text-lg leading-relaxed text-[var(--text-secondary)] sm:text-xl"
          >
            {personal.shortBio}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <button
              onClick={() => handleScroll("projects")}
              className="group inline-flex items-center gap-2 rounded-xl bg-[var(--brand-accent)] px-5 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[var(--brand-accent-hover)]"
            >
              View Projects
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </button>

            <button
              onClick={() => handleScroll("contact")}
              className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg)] px-5 py-3 text-sm font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--brand-accent)] hover:bg-[var(--brand-secondary)]/40"
            >
              <Mail className="h-4 w-4 text-[var(--brand-accent)]" />
              Contact Me
            </button>

            <a
              href={personal.resumePath}
              download="Rakib-Hossen-Resume.pdf"
              className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-4 py-3 text-sm font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--brand-accent)] hover:text-[var(--text-primary)]"
            >
              <Download className="h-4 w-4 text-[var(--brand-accent)]" />
              Resume
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="mt-10 flex items-center gap-3 border-t border-[var(--border-subtle)] pt-6"
          >
            <span className="text-xs font-medium text-[var(--text-secondary)]">
              Connect:
            </span>
            <a
              href={personal.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg)] px-3 py-1.5 text-xs font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--brand-accent)] hover:text-[var(--brand-accent-hover)]"
            >
              <GithubIcon className="h-3.5 w-3.5" />
              GitHub
            </a>
            <a
              href={personal.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg)] px-3 py-1.5 text-xs font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--brand-accent)] hover:text-[var(--brand-accent-hover)]"
            >
              <LinkedinIcon className="h-3.5 w-3.5" />
              LinkedIn
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
