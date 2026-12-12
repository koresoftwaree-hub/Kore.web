"use client"

interface KoreLogoProps {
  className?: string
  size?: "sm" | "md" | "lg" | "xl"
  variant?: "full" | "compact"
}

export function KoreLogo({
  className = "",
  size = "md",
  variant = "full",
}: KoreLogoProps) {
  const sizes = {
    sm: "text-2xl",
    md: "text-4xl",
    lg: "text-6xl",
    xl: "text-8xl",
  }

  return (
    <div
      className={`font-heading font-bold tracking-tight select-none ${sizes[size]} ${className}`}
      style={{ fontFamily: "var(--font-heading)" }}
    >
      <span className="text-white">{variant === "compact" ? "k" : "kore"}</span>
      <span className="text-[#38BDF8]">.</span>
    </div>
  )
}

