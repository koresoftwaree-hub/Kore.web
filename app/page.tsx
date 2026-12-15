"use client"

import { useState, useRef, useEffect, useCallback } from "react"
import { useScroll, useMotionValueEvent, motion } from "motion/react"
import { Navigation } from "@/components/navigation"
import { AuroraBackground } from "@/components/aurora-background"
import { HeroSection } from "@/components/sections/hero-section"
import { ProblemSection } from "@/components/sections/problem-section"
import { SystemPillars } from "@/components/sections/system-pillars"
import { NFCShowcase } from "@/components/sections/nfc-showcase"
import { CasesSection } from "@/components/sections/cases-section"
import { FAQSection } from "@/components/sections/faq-section"
import { CTASection } from "@/components/sections/cta-section"
import { Footer } from "@/components/footer"

export default function Home() {
  const [isSwitched, setIsSwitched] = useState(false)
  const [hasInteracted, setHasInteracted] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)
  const dotRef = useRef<HTMLSpanElement>(null)

  const [dotOrigin, setDotOrigin] = useState<{
    x: number | null
    y: number | null
    viewportRadius: number
    maxRadius: number
  }>({
    x: null,
    y: null,
    viewportRadius: 900,
    maxRadius: 3000,
  })

  const updateDotPosition = useCallback(() => {
    if (!containerRef.current || !dotRef.current) return
    const containerRect = containerRef.current.getBoundingClientRect()
    const oRect = dotRef.current.getBoundingClientRect()

    const x = Math.round(oRect.left + oRect.width / 2 - containerRect.left)
    const y = Math.round(oRect.top + oRect.height / 2 - containerRect.top)

    const vw = window.innerWidth
    const vh = window.innerHeight
    const vx = Math.round(oRect.left + oRect.width / 2)
    const vy = Math.max(0, Math.round(oRect.top + oRect.height / 2))
    const viewportRadius = Math.ceil(
      Math.max(
        Math.hypot(vx, vy),
        Math.hypot(vw - vx, vy),
        Math.hypot(vx, vh - vy),
        Math.hypot(vw - vx, vh - vy)
      ) + 24
    )

    const w = containerRect.width
    const h = containerRect.height
    const maxRadius = Math.ceil(
      Math.max(
        Math.hypot(x, y),
        Math.hypot(w - x, y),
        Math.hypot(x, h - y),
        Math.hypot(w - x, h - y)
      ) + 60
    )

    setDotOrigin({ x, y, viewportRadius, maxRadius })
  }, [])

  // Sincronización inicial si el usuario entra ya scrolleado o desde un #ancla
  useEffect(() => {
    if (window.scrollY > 20) {
      setIsSwitched(true)
    }
  }, [])

  // Medición únicamente cuando kore. está en su posición base (sin desplazar)
  useEffect(() => {
    if (isSwitched) return
    updateDotPosition()

    if (typeof document !== "undefined" && document.fonts?.ready) {
      document.fonts.ready.then(() => {
        if (!isSwitched) updateDotPosition()
      })
    }

    const ro = new ResizeObserver(() => {
      if (!isSwitched) updateDotPosition()
    })
    if (containerRef.current) ro.observe(containerRef.current)
    if (dotRef.current) ro.observe(dotRef.current)

    const onResize = () => {
      if (!isSwitched) updateDotPosition()
    }
    window.addEventListener("resize", onResize, { passive: true })
    return () => {
      ro.disconnect()
      window.removeEventListener("resize", onResize)
    }
  }, [isSwitched, updateDotPosition])

  const handleToggle = () => {
    if (!isSwitched) {
      updateDotPosition()
    }
    setHasInteracted(true)
    setIsSwitched((prev) => !prev)
  }

  const { scrollY } = useScroll()
  useMotionValueEvent(scrollY, "change", (latest) => {
    if (latest > 20) {
      if (!isSwitched) {
        updateDotPosition()
        setHasInteracted(true)
        setIsSwitched(true)
      }
    } else if (latest <= 5) {
      if (isSwitched) {
        setHasInteracted(true)
        setIsSwitched(false)
      }
    }
  })

  const hasOrigin = dotOrigin.x !== null && dotOrigin.y !== null
  const clipZero = hasOrigin
    ? `circle(0px at ${dotOrigin.x}px ${dotOrigin.y}px)`
    : "circle(0px at 50% 22%)"
  const clipViewport = hasOrigin
    ? `circle(${dotOrigin.viewportRadius}px at ${dotOrigin.x}px ${dotOrigin.y}px)`
    : "circle(90% at 50% 22%)"
  const clipFull = hasOrigin
    ? `circle(${dotOrigin.maxRadius}px at ${dotOrigin.x}px ${dotOrigin.y}px)`
    : "circle(160% at 50% 22%)"

  return (
    <div
      className={`relative min-h-screen text-white selection:bg-[#0A5A8C] selection:text-white transition-colors duration-700 ${
        isSwitched ? "bg-[#0A0A0A]" : "bg-[#0A5A8C]"
      }`}
    >
      <AuroraBackground />
      <Navigation />

      <main className="relative z-10 flex flex-col">
        <div
          ref={containerRef}
          className="relative w-full overflow-hidden"
          style={{
            background: "radial-gradient(circle at 50% 25%, #0E6BA5 0%, #0A5A8C 75%)",
          }}
        >
          <motion.div
            initial={false}
            animate={{
              clipPath: !hasInteracted
                ? isSwitched
                  ? clipFull
                  : clipZero
                : isSwitched
                  ? [clipZero, clipViewport, clipFull]
                  : [clipFull, clipViewport, clipZero],
            }}
            transition={
              !hasInteracted
                ? { duration: 0 }
                : {
                    duration: 1.35,
                    times: isSwitched ? [0, 0.85, 1] : [0, 0.15, 1],
                    ease: [0.32, 0, 0.2, 1],
                  }
            }
            style={{ willChange: "clip-path" }}
            className="absolute inset-0 bg-[#0A0A0A] pointer-events-none z-0"
          />

          <div className="relative z-10">
            <HeroSection
              isSwitched={isSwitched}
              onToggleSwitch={handleToggle}
              dotRef={dotRef}
            />
            <ProblemSection isSwitched={isSwitched} />
          </div>
        </div>

        <SystemPillars />
        <NFCShowcase />
        <CasesSection />
        <FAQSection />
        <CTASection />
      </main>

      <Footer />
    </div>
  )
}