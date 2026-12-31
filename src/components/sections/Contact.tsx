"use client"

import { useState } from "react"
import { Mail, Send, ArrowUpRight, User, AtSign, PenLine } from "lucide-react"
import { GithubIcon, LinkedinIcon } from "@/src/components/ui/SocialIcons"
import { personal } from "@/src/data/personal"
import { SectionHeader } from "@/src/components/ui/SectionHeader"
import { Reveal } from "@/src/components/animations/Reveal"

const contactLinks = [
  {
    icon: Mail,
    label: "Direct Email",
    value: personal.email,
    href: `mailto:${personal.email}`,
  },
  {
    icon: LinkedinIcon,
    label: "LinkedIn",
    value: "linkedin.com/in/rakib-hossendev",
    href: personal.linkedin,
  },
  {
    icon: GithubIcon,
    label: "GitHub",
    value: "github.com/rakibhossendev",
    href: personal.github,
  },
]

export function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  })
  const [sent, setSent] = useState(false)

  const buildMailtoUrl = () => {
    const subject = formData.subject.trim() || "Portfolio Contact"
    const body = [
      `Name: ${formData.name.trim()}`,
      `Email: ${formData.email.trim()}`,
      "",
      formData.message.trim(),
    ].join("\r\n")
    return `mailto:${personal.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    window.location.href = buildMailtoUrl()
    setSent(true)
    setTimeout(() => setSent(false), 8000)
  }

  return (
    <section
      id="contact"
      className="section-padding border-t border-[var(--border-subtle)] bg-[var(--bg)]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeader
            eyebrow="Contact"
            title="Let's Work Together"
            description="Open to software engineering roles, full-stack opportunities, and interesting collaborations."
          />
        </Reveal>

        <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:gap-12 items-start">
          {/* Direct Channels */}
          <Reveal direction="left" className="lg:col-span-5">
            <h3 className="font-heading text-xl font-bold text-[var(--text-primary)]">
              Reach out directly
            </h3>
            <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
              Feel free to contact me via email or connect through LinkedIn and
              GitHub.
            </p>

            <div className="mt-6 flex flex-col gap-3">
              {contactLinks.map(({ icon: Icon, label, value, href }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith("mailto") ? undefined : "_blank"}
                  rel="noopener noreferrer"
                  data-cursor-label={href.startsWith("mailto") ? "Email" : "Open"}
                  className="group flex items-center gap-3.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg)] p-4 transition-colors hover:border-[var(--brand-accent)] hover:bg-[var(--brand-secondary)]/25"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[var(--brand-secondary)] text-[var(--brand-accent)]">
                    <Icon className="h-4 w-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-[var(--text-secondary)]">
                      {label}
                    </p>
                    <p className="mt-0.5 truncate text-sm font-semibold text-[var(--text-primary)]">
                      {value}
                    </p>
                  </div>
                  <ArrowUpRight className="ml-auto h-4 w-4 shrink-0 text-[var(--text-secondary)] transition-colors group-hover:text-[var(--brand-accent)]" />
                </a>
              ))}
            </div>
          </Reveal>

          {/* Form */}
          <Reveal direction="right" className="lg:col-span-7">
            <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-6 sm:p-8">
              <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="mb-1.5 block text-xs font-semibold text-[var(--text-primary)]"
                    >
                      Your Name
                    </label>
                    <div className="relative">
                      <User className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--text-secondary)]" />
                      <input
                        id="contact-name"
                        type="text"
                        required
                        placeholder="Jane Doe"
                        value={formData.name}
                        onChange={(e) =>
                          setFormData((p) => ({ ...p, name: e.target.value }))
                        }
                        className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg)] py-2.5 pl-10 pr-4 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--brand-accent)] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="mb-1.5 block text-xs font-semibold text-[var(--text-primary)]"
                    >
                      Your Email
                    </label>
                    <div className="relative">
                      <AtSign className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--text-secondary)]" />
                      <input
                        id="contact-email"
                        type="email"
                        required
                        placeholder="jane@company.com"
                        value={formData.email}
                        onChange={(e) =>
                          setFormData((p) => ({ ...p, email: e.target.value }))
                        }
                        className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg)] py-2.5 pl-10 pr-4 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--brand-accent)] focus:outline-none"
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="mb-1.5 block text-xs font-semibold text-[var(--text-primary)]"
                  >
                    Subject
                  </label>
                  <div className="relative">
                    <PenLine className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--text-secondary)]" />
                    <input
                      id="contact-subject"
                      type="text"
                      required
                      placeholder="Project inquiry or role"
                      value={formData.subject}
                      onChange={(e) =>
                        setFormData((p) => ({ ...p, subject: e.target.value }))
                      }
                      className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg)] py-2.5 pl-10 pr-4 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--brand-accent)] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="mb-1.5 block text-xs font-semibold text-[var(--text-primary)]"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    required
                    rows={5}
                    placeholder="Describe your project, job opening, or message..."
                    value={formData.message}
                    onChange={(e) =>
                      setFormData((p) => ({ ...p, message: e.target.value }))
                    }
                    className="w-full resize-none rounded-xl border border-[var(--border-subtle)] bg-[var(--bg)] p-4 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--brand-accent)] focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[var(--brand-accent)] py-3 text-sm font-semibold text-white transition-colors hover:bg-[var(--brand-accent-hover)]"
                >
                  <Send className="h-4 w-4" />
                  Send Message
                </button>

                {sent && (
                  <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4">
                    <p className="text-xs font-semibold text-emerald-700">
                      ✓ Mail app opened
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)]">
                      Your email is drafted and addressed to{" "}
                      <span className="font-semibold text-[var(--text-primary)]">
                        {personal.email}
                      </span>
                      . If nothing opened,{" "}
                      <a
                        href={buildMailtoUrl()}
                        className="font-semibold text-[var(--brand-accent-hover)] underline"
                      >
                        click here to open the prefilled email
                      </a>
                      .
                    </p>
                  </div>
                )}
              </form>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
