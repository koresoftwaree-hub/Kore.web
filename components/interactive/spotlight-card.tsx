"use client"

import React, { useRef, useState, useCallback } from "react"
import { motion, useMotionValue, useMotionTemplate } from "motion/react"

interface SpotlightCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode
  className?: string
  innerClassName?: string
  spotlightColor?: string
  borderColor?: string
  radius?: number
}

export function SpotlightCard({
  children,
  className = "",
  innerClassName = "",
  spotlightColor = "rgba(56, 189, 248, 0.12)",
  borderColor = "rgba(56, 189, 248, 0.4)",
  radius = 320,
  ...props
}: SpotlightCardProps) {
  const cardRef = useRef<HTMLDivElement>(null)
  const [isHovered, setIsHovered] = useState(false)

  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)

  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      if (!cardRef.current) return
      const rect = cardRef.current.getBoundingClientRect()
      mouseX.set(e.clientX - rect.left)
      mouseY.set(e.clientY - rect.top)
    },
    [mouseX, mouseY]
  )

  const handleMouseEnter = useCallback(() => setIsHovered(true), [])
  const handleMouseLeave = useCallback(() => setIsHovered(false), [])

  const borderGlow = useMotionTemplate`radial-gradient(${radius}px circle at ${mouseX}px ${mouseY}px, ${borderColor}, transparent 70%)`
  const innerSpotlight = useMotionTemplate`radial-gradient(${radius * 1.2}px circle at ${mouseX}px ${mouseY}px, ${spotlightColor}, transparent 80%)`

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className={`relative rounded-2xl p-[1px] transition-all duration-300 ${className}`}
      {...props}
    >
      {/* Dynamic Cursor Reactive Border Glow */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-2xl transition-opacity duration-300"
        style={{
          background: borderGlow,
          opacity: isHovered ? 1 : 0,
        }}
      />

      {/* Structural Static Border (dim state) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-2xl border border-[#2A2A2A] transition-colors duration-300"
      />

      {/* Card Content Surface with High-End Glassmorphism */}
      <div
        className={`relative h-full w-full rounded-[calc(1rem-1px)] bg-[#121212]/85 backdrop-blur-md overflow-hidden ${innerClassName}`}
      >
        {/* Subtle Specular Top Highlight */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent"
        />

        {/* Dynamic Cursor Reactive Inner Spotlight */}
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 transition-opacity duration-300"
          style={{
            background: innerSpotlight,
            opacity: isHovered ? 1 : 0,
          }}
        />

        <div className="relative z-10 h-full w-full">{children}</div>
      </div>
    </div>
  )
}
