import type { Skill, SkillProficiency } from "@/src/types"
import { TechIcon } from "@/src/components/ui/TechIcon"
import { cn } from "@/src/lib/utils"

interface SkillCardProps {
  skill: Skill
}

const proficiencyStyles: Record<SkillProficiency, string> = {
  Experienced:
    "bg-[var(--brand-secondary)] text-[var(--brand-accent-hover)] border-[#FBCFE8]",
  "Working Knowledge":
    "bg-[var(--bg-secondary)] text-[var(--text-primary)] border-[var(--border-subtle)]",
  "Currently Exploring":
    "bg-[var(--bg)] text-[var(--text-secondary)] border-dashed border-[var(--border-subtle)]",
}

export function SkillCard({ skill }: SkillCardProps) {
  return (
    <div className="group flex h-full flex-col justify-between gap-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg)] p-4 transition-all duration-200 hover:border-[var(--brand-accent)] hover:shadow-sm">
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] transition-colors group-hover:border-[var(--brand-accent)]/40 group-hover:bg-[var(--brand-secondary)]/40">
          <TechIcon name={skill.name} className="h-5 w-5" />
        </div>
        <div className="min-w-0">
          <h3 className="truncate font-heading text-sm font-bold text-[var(--text-primary)]">
            {skill.name}
          </h3>
          <p className="truncate text-[11px] text-[var(--text-secondary)]">
            {skill.category}
          </p>
        </div>
      </div>

      {skill.note && (
        <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
          {skill.note}
        </p>
      )}

      <div className="mt-auto pt-1">
        <span
          className={cn(
            "inline-block rounded-full border px-2.5 py-0.5 text-[11px] font-medium",
            proficiencyStyles[skill.proficiency]
          )}
        >
          {skill.proficiency}
        </span>
      </div>
    </div>
  )
}
