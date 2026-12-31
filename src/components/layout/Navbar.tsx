"use client"

import { useState, useEffect, useCallback } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Menu, X, Download } from "lucide-react"
import { motion, AnimatePresence } from "motion/react"
import { GithubIcon } from "@/src/components/ui/SocialIcons"
import { personal } from "@/src/data/personal"
import { cn } from "@/src/lib/utils"

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
]

export function Navbar() {
  const [activeSection, setActiveSection] = useState("home")
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const pathname = usePathname()
  const isHome = pathname === "/"

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 16)

      const sections = navLinks.map((l) => l.href.slice(1))
      for (const id of [...sections].reverse()) {
        const el = document.getElementById(id)
        if (el) {
          const rect = el.getBoundingClientRect()
          if (rect.top <= 140) {
            setActiveSection(id)
            break
          }
        }
      }
    }

    handleScroll()
    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const handleNavClick = useCallback(
    (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
      e.preventDefault()
      const id = href.slice(1)
      const el = document.getElementById(id)
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "start" })
      }
      setMobileOpen(false)
    },
    []
  )

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false)
    }
    window.addEventListener("keydown", handler)
    return () => window.removeEventListener("keydown", handler)
  }, [])

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : ""
    return () => {
      document.body.style.overflow = ""
    }
  }, [mobileOpen])

  const initials = personal.name
    .split(" ")
    .map((w) => w[0])
    .join("")

  const logoContent = (
    <div className="flex items-center gap-2.5">
      <div className="relative flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg)] shadow-xs transition-colors group-hover:border-[var(--brand-accent)]">
        <span className="font-heading text-xs font-extrabold tracking-tight text-[var(--text-primary)]">
          {initials}
        </span>
        <span className="absolute -right-0.5 -top-0.5 h-2 w-2 rounded-full bg-[var(--brand-accent)]" />
      </div>
      <span className="hidden font-heading text-sm font-bold tracking-tight text-[var(--text-primary)] sm:inline">
        Rakib Hossen
      </span>
    </div>
  )

  return (
    <>
      <header
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-200",
          scrolled
            ? "glass-nav shadow-[0_1px_12px_rgba(24,24,27,0.04)]"
            : "bg-white/60 backdrop-blur-sm border-b border-transparent"
        )}
        role="banner"
      >
        <nav
          className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8"
          aria-label="Main navigation"
        >
          {isHome ? (
            <a
              href="#home"
              onClick={(e) => handleNavClick(e, "#home")}
              className="group"
              aria-label="Rakib Hossen - Home"
            >
              {logoContent}
            </a>
          ) : (
            <Link href="/" className="group" aria-label="Rakib Hossen - Home">
              {logoContent}
            </Link>
          )}

          {/* Desktop Navigation */}
          <ul className="hidden items-center gap-1 lg:flex" role="list">
            {navLinks.map((link) => {
              const id = link.href.slice(1)
              const isActive = isHome && activeSection === id
              const classes = cn(
                "relative block rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors duration-200",
                isActive
                  ? "text-[var(--brand-accent-hover)]"
                  : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              )

              return (
                <li key={link.href} className="relative">
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-[var(--brand-secondary)]"
                    />
                  )}
                  {isHome ? (
                    <a
                      href={link.href}
                      onClick={(e) => handleNavClick(e, link.href)}
                      className={cn(classes, "relative z-10")}
                      aria-current={isActive ? "page" : undefined}
                    >
                      {link.label}
                    </a>
                  ) : (
                    <Link
                      href={`/${link.href}`}
                      className={cn(classes, "relative z-10")}
                      onClick={() => setMobileOpen(false)}
                    >
                      {link.label}
                    </Link>
                  )}
                </li>
              )
            })}
          </ul>

          {/* Desktop Actions */}
          <div className="hidden items-center gap-2 lg:flex">
            <a
              href={personal.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg)] text-[var(--text-secondary)] transition-colors hover:border-[var(--brand-accent)] hover:text-[var(--text-primary)]"
              aria-label="GitHub profile"
            >
              <GithubIcon className="h-4 w-4" />
            </a>
            <a
              href={personal.resumePath}
              download="Rakib-Hossen-Resume.pdf"
              className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg)] px-3.5 text-sm font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--brand-accent)] hover:bg-[var(--brand-secondary)]/50"
            >
              <Download className="h-3.5 w-3.5 text-[var(--brand-accent)]" />
              Resume
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg)] text-[var(--text-primary)] transition-colors hover:border-[var(--brand-accent)] lg:hidden"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </nav>
      </header>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 bg-white/95 backdrop-blur-md lg:hidden"
            id="mobile-nav"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
          >
            <div className="flex h-full flex-col justify-between px-6 pt-24 pb-8">
              <nav>
                <ul className="flex flex-col gap-1.5" role="list">
                  {navLinks.map((link) => {
                    const id = link.href.slice(1)
                    const isActive = isHome && activeSection === id
                    const classes = cn(
                      "flex items-center justify-between rounded-xl px-4 py-3 text-base font-medium transition-colors",
                      isActive
                        ? "bg-[var(--brand-secondary)] text-[var(--brand-accent-hover)]"
                        : "text-[var(--text-primary)] hover:bg-[var(--bg-secondary)]"
                    )
                    return (
                      <li key={link.href}>
                        {isHome ? (
                          <a
                            href={link.href}
                            onClick={(e) => handleNavClick(e, link.href)}
                            className={classes}
                          >
                            <span>{link.label}</span>
                          </a>
                        ) : (
                          <Link
                            href={`/${link.href}`}
                            className={classes}
                            onClick={() => setMobileOpen(false)}
                          >
                            <span>{link.label}</span>
                          </Link>
                        )}
                      </li>
                    )
                  })}
                </ul>
              </nav>

              <div className="flex flex-col gap-3 border-t border-[var(--border-subtle)] pt-6">
                <a
                  href={personal.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-4 py-3 text-sm font-medium text-[var(--text-primary)]"
                >
                  <GithubIcon className="h-4 w-4" />
                  GitHub Profile
                </a>
                <a
                  href={personal.resumePath}
                  download="Rakib-Hossen-Resume.pdf"
                  className="flex items-center justify-center gap-2 rounded-xl bg-[var(--brand-accent)] px-4 py-3 text-sm font-semibold text-white"
                >
                  <Download className="h-4 w-4" />
                  Download Resume
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
