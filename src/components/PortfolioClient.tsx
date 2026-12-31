"use client"

import { useState, useCallback } from "react"
import { MotionConfig } from "motion/react"
import { IntroLoader } from "@/src/components/animations/IntroLoader"
import { Navbar } from "@/src/components/layout/Navbar"
import { Footer } from "@/src/components/layout/Footer"
import { Hero } from "@/src/components/sections/Hero"
import { About } from "@/src/components/sections/About"
import { Skills } from "@/src/components/sections/Skills"
import { Projects } from "@/src/components/sections/Projects"
import { Experience } from "@/src/components/sections/Experience"
import { Education } from "@/src/components/sections/Education"
import { Contact } from "@/src/components/sections/Contact"

export function PortfolioClient() {
  const [loaded, setLoaded] = useState(false)

  const handleLoaderComplete = useCallback(() => {
    setLoaded(true)
  }, [])

  return (
    <MotionConfig reducedMotion="user">
      <IntroLoader onComplete={handleLoaderComplete} />
      <div
        className={[
          "transition-opacity duration-300",
          loaded ? "opacity-100" : "opacity-0",
        ].join(" ")}
      >
        <Navbar />
        <main id="main-content">
          <Hero />
          <About />
          <Skills />
          <Projects />
          <Experience />
          <Education />
          <Contact />
        </main>
        <Footer />
      </div>
    </MotionConfig>
  )
}
