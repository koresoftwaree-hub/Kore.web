"use client"

interface KoreLogoProps {
  className?: string
  size?: "sm" | "md" | "lg" | "xl"
  variant?: "full" | "compact"
  dotClassName?: string
}

export function KoreLogo({
  className = "",
  size = "md",
  variant = "full",
  dotClassName,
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
      <span className={dotClassName ?? "text-[#38BDF8]"}>.</span>
    </div>
  )
}

