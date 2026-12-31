"use client"

import type { ReactNode } from "react"
import { motion } from "motion/react"
import { cn } from "@/src/lib/utils"

interface RevealProps {
  children: ReactNode
  /** Animation delay in ms */
  delay?: number
  /** Slide-in direction */
  direction?: "up" | "left" | "right" | "none"
  className?: string
}

export function Reveal({
  children,
  delay = 0,
  direction = "up",
  className,
}: RevealProps) {
  const initialOffset =
    direction === "up"
      ? { y: 24, x: 0 }
      : direction === "left"
        ? { x: -24, y: 0 }
        : direction === "right"
          ? { x: 24, y: 0 }
          : { x: 0, y: 0 }

  return (
    <motion.div
      initial={{ opacity: 0, ...initialOffset }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{
        duration: 0.55,
        delay: delay / 1000,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={cn(className)}
    >
      {children}
    </motion.div>
  )
}
