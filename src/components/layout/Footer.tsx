import { Mail } from "lucide-react"
import {
  GithubIcon,
  LinkedinIcon,
  FacebookIcon,
} from "@/src/components/ui/SocialIcons"
import { personal } from "@/src/data/personal"

export function Footer() {
  const year = new Date().getFullYear()

  const socials = [
    { icon: GithubIcon, href: personal.github, label: "GitHub" },
    { icon: LinkedinIcon, href: personal.linkedin, label: "LinkedIn" },
    { icon: FacebookIcon, href: personal.facebook, label: "Facebook" },
    { icon: Mail, href: `mailto:${personal.email}`, label: "Email" },
  ]

  return (
    <footer className="border-t border-[var(--border-subtle)] bg-[var(--bg-secondary)]">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
          <div>
            <p className="font-heading text-sm font-bold text-[var(--text-primary)]">
              {personal.name}
            </p>
            <p className="mt-0.5 text-xs text-[var(--text-secondary)]">
              {personal.role} • {personal.location}
            </p>
          </div>

          <div className="flex items-center gap-2">
            {socials.map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith("mailto") ? undefined : "_blank"}
                rel="noopener noreferrer"
                aria-label={label}
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg)] text-[var(--text-secondary)] transition-colors hover:border-[var(--brand-accent)] hover:text-[var(--brand-accent)]"
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-2 border-t border-[var(--border-subtle)] pt-6 text-xs text-[var(--text-secondary)] sm:flex-row sm:items-center">
          <p>
            © {year} {personal.name}. All rights reserved.
          </p>
          <p>Built with Next.js, TypeScript, Tailwind CSS &amp; Motion</p>
        </div>
      </div>
    </footer>
  )
}
