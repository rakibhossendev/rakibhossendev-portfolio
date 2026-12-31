"use client"

import { useEffect, useState } from "react"
import { AnimatePresence, motion } from "motion/react"
import { personal } from "@/src/data/personal"

export function IntroLoader({ onComplete }: { onComplete: () => void }) {
  const [progress, setProgress] = useState(0)
  const [visible, setVisible] = useState(true)

  useEffect(() => {
    let cancelled = false

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches
    let seen = false
    try {
      seen = window.sessionStorage.getItem("portfolio-intro-seen") === "1"
    } catch {
      // Ignore storage errors in private browsing.
    }

    if (seen || reducedMotion) {
      requestAnimationFrame(() => {
        if (cancelled) return
        setVisible(false)
        onComplete()
      })
      return () => {
        cancelled = true
      }
    }

    const startTime = performance.now()
    const duration = 700
    let rafId = 0

    const tick = (now: number) => {
      if (cancelled) return
      const elapsed = now - startTime
      const raw = Math.min(elapsed / duration, 1)
      const eased = 1 - Math.pow(1 - raw, 3)
      setProgress(Math.round(eased * 100))

      if (raw < 1) {
        rafId = requestAnimationFrame(tick)
      } else {
        try {
          window.sessionStorage.setItem("portfolio-intro-seen", "1")
        } catch {
          // Ignore storage errors.
        }
        setVisible(false)
        onComplete()
      }
    }

    rafId = requestAnimationFrame(tick)

    return () => {
      cancelled = true
      cancelAnimationFrame(rafId)
    }
  }, [onComplete])

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="intro-loader"
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            transition: { duration: 0.35, ease: [0.22, 1, 0.36, 1] },
          }}
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-[var(--bg)] px-6"
          role="status"
          aria-label="Loading portfolio"
        >
          <div className="flex w-full max-w-xs flex-col items-center text-center">
            <span className="rounded-full bg-[var(--brand-secondary)] px-3 py-1 font-mono text-[11px] font-medium text-[var(--brand-accent-hover)]">
              {personal.role}
            </span>
            <h1 className="mt-4 font-heading text-2xl font-bold tracking-tight text-[var(--text-primary)] sm:text-3xl">
              {personal.name}
            </h1>
            <div className="mt-6 h-1 w-full overflow-hidden rounded-full bg-[var(--border-subtle)]">
              <div
                className="h-full rounded-full bg-[var(--brand-accent)] transition-[width] duration-75"
                style={{ width: `${progress}%` }}
              />
            </div>
            <span className="mt-2 font-mono text-[11px] tabular-nums text-[var(--text-secondary)]">
              {progress}%
            </span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
