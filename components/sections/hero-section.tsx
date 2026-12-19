"use client"

import { useRef, useState, useEffect } from "react"
import { FaWhatsapp } from "react-icons/fa"
import { motion } from "motion/react"

const WHATSAPP_HERO =
  "https://wa.me/5492216714779?text=Hola%2C%20quiero%20conocer%20el%20Sistema%20Kore%20para%20mi%20negocio"

interface HeroSectionProps {
  isSwitched: boolean
  onToggleSwitch: () => void
  dotRef?: React.RefObject<HTMLSpanElement | null>
}

export function HeroSection({ isSwitched, onToggleSwitch, dotRef }: HeroSectionProps) {
  const [typedCount, setTypedCount] = useState(0)
  const [dotLanded, setDotLanded] = useState(false)
  const [oreWidth, setOreWidth] = useState(0)
  const oreRef = useRef<HTMLSpanElement>(null)

  // Medición dinámica del ancho real del bloque "ore"
  useEffect(() => {
    if (!oreRef.current) return
    const updateWidth = () => {
      if (oreRef.current) {
        setOreWidth(oreRef.current.offsetWidth)
      }
    }
    updateWidth()
    const ro = new ResizeObserver(updateWidth)
    ro.observe(oreRef.current)
    window.addEventListener("resize", updateWidth)
    return () => {
      ro.disconnect()
      window.removeEventListener("resize", updateWidth)
    }
  }, [])

  // Secuencia de tipeo con delay inicial de 0.4s y ritmo visible (~100ms por letra)
  useEffect(() => {
    const t1 = setTimeout(() => setTypedCount(1), 400)
    const t2 = setTimeout(() => setTypedCount(2), 500)
    const t3 = setTimeout(() => setTypedCount(3), 600)
    const t4 = setTimeout(() => setTypedCount(4), 700)
    return () => {
      clearTimeout(t1)
      clearTimeout(t2)
      clearTimeout(t3)
      clearTimeout(t4)
    }
  }, [])

  return (
    <section
      id="inicio"
      className="relative min-h-[100svh] w-full flex flex-col justify-center items-center pt-20 pb-10 px-4 bg-transparent"
    >
      {/* CONTENIDO EDITORIAL DE LA PORTADA */}
      <div className="relative z-10 w-full max-w-5xl mx-auto flex flex-col items-center text-center -translate-y-2 sm:-translate-y-4 select-none">

        {/* WORDMARK kore. / k. CON INTERRUPTOR */}
        <div className="relative inline-flex items-baseline justify-center px-2 sm:px-4 mb-7 sm:mb-10">
          <motion.div
            animate={{ x: isSwitched ? oreWidth / 2 : 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="relative inline-flex items-baseline justify-center"
          >
            <div
              role="button"
              tabIndex={0}
              onClick={onToggleSwitch}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault()
                  onToggleSwitch()
                }
              }}
              aria-label="Alternar vista de marca kore."
              className="text-[5.5rem] xs:text-[6.5rem] sm:text-[9rem] md:text-[11.5rem] lg:text-[14rem] font-heading font-bold tracking-tighter leading-none text-white flex items-baseline cursor-pointer antialiased focus:outline-none"
              style={{
                fontFamily: "var(--font-heading)",
                textRendering: "geometricPrecision",
                WebkitFontSmoothing: "antialiased",
              }}
              title="Click para alternar el sistema"
            >
              <span>k</span>
              <span
                ref={oreRef}
                className="inline-flex items-baseline origin-left"
              >
                {/* Origen exacto de la onda expansiva en el centro de la "o" */}
                <motion.span
                  ref={dotRef}
                  animate={{
                    opacity: isSwitched ? 0 : (typedCount >= 2 ? 1 : 0),
                    x: isSwitched ? -30 : 0,
                  }}
                  transition={{ duration: 0.22, delay: isSwitched ? 0.22 : 0, ease: "easeInOut" }}
                  style={{ transform: !isSwitched ? "none" : undefined }}
                  className="inline-block origin-left"
                >
                  o
                </motion.span>
                <motion.span
                  animate={{
                    opacity: isSwitched ? 0 : (typedCount >= 3 ? 1 : 0),
                    x: isSwitched ? -22 : 0,
                  }}
                  transition={{ duration: 0.22, delay: isSwitched ? 0.11 : 0.06, ease: "easeInOut" }}
                  style={{ transform: !isSwitched ? "none" : undefined }}
                  className="inline-block origin-left"
                >
                  r
                </motion.span>
                <motion.span
                  animate={{
                    opacity: isSwitched ? 0 : (typedCount >= 4 ? 1 : 0),
                    x: isSwitched ? -16 : 0,
                  }}
                  transition={{ duration: 0.22, delay: isSwitched ? 0 : 0.12, ease: "easeInOut" }}
                  style={{ transform: !isSwitched ? "none" : undefined }}
                  className="inline-block origin-left"
                >
                  e
                </motion.span>
              </span>
              <motion.span
                initial={{ y: -68, opacity: 0 }}
                animate={{
                  y: typedCount >= 4 ? 0 : -68,
                  opacity: typedCount >= 4 ? 1 : 0,
                  x: isSwitched ? -oreWidth : 0,
                }}
                transition={{
                  y: { type: "spring", stiffness: 420, damping: 17, delay: 0.8 },
                  opacity: { duration: 0.15, delay: 0.8 },
                  x: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
                }}
                onAnimationComplete={() => setDotLanded(true)}
                className={`inline-block transition-colors duration-500 ${
                  isSwitched
                    ? "text-[#38BDF8] [text-shadow:0_0_26px_rgba(56,189,248,0.85)]"
                    : "text-white"
                }`}
              >
                .
              </motion.span>
            </div>
          </motion.div>
        </div>

        {/* MANIFIESTO (H1 SEMÁNTICO) Y BOTÓN WHATSAPP */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: dotLanded ? 1 : 0, y: dotLanded ? 0 : 14 }}
          transition={{ duration: 0.5, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col items-center text-center max-w-sm sm:max-w-xl mx-auto px-2"
        >
          <p className="text-base sm:text-xl font-semibold text-white tracking-tight">
            No hacemos páginas sueltas.
          </p>
          <h1
            className={`mt-2 text-sm sm:text-lg font-normal leading-relaxed tracking-tight transition-colors duration-500 ${
              isSwitched ? "text-[#A1A1AA]" : "text-white/90"
            }`}
          >
            Generamos y trabajamos sobre el sistema que hace que tu negocio sea la primera opción en tu ciudad.
          </h1>

          <motion.a
            href={WHATSAPP_HERO}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className={`relative inline-flex items-center gap-3 mt-9 sm:mt-12 px-8 py-4 sm:px-10 sm:py-5 rounded-xl text-white text-base sm:text-lg font-semibold tracking-wide transition-all duration-500 ${
              isSwitched
                ? "bg-[#0A5A8C] hover:bg-[#1E90FF] shadow-[0_0_28px_rgba(10,90,140,0.45)] border-t border-t-[#38BDF8]/50 border-x border-x-[#38BDF8]/20 border-b border-b-[#0A5A8C]/50"
                : "bg-[#0A0A0A] shadow-[0_8px_30px_rgba(0,0,0,0.5)] border border-white/20 hover:border-white/40"
            }`}
          >
            <FaWhatsapp className="w-6 h-6 sm:w-7 sm:h-7 text-white relative z-10 shrink-0" />
            <span>Consultar por WhatsApp</span>
          </motion.a>
        </motion.div>

      </div>
    </section>
  )
}