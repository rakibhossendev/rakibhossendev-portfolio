import type { ReactNode } from "react"

interface SectionHeaderProps {
  eyebrow?: string
  title: string
  description?: string
  icon?: ReactNode
  centered?: boolean
}

export function SectionHeader({
  eyebrow,
  title,
  description,
  icon,
  centered = false,
}: SectionHeaderProps) {
  return (
    <div
      className={[
        "flex flex-col gap-2.5",
        centered ? "items-center text-center" : "items-start text-left",
      ].join(" ")}
    >
      {eyebrow && (
        <div className="inline-flex items-center gap-1.5 rounded-full bg-[var(--brand-secondary)] px-3 py-1 text-xs font-semibold text-[var(--brand-accent-hover)]">
          {icon && <span aria-hidden="true">{icon}</span>}
          <span>{eyebrow}</span>
        </div>
      )}

      <h2 className="font-heading text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl">
        {title}
      </h2>

      {description && (
        <p className="max-w-2xl text-base leading-relaxed text-[var(--text-secondary)]">
          {description}
        </p>
      )}
    </div>
  )
}
