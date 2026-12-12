"use client"

import { useRef, useState, useEffect } from "react"
import { WhatsAppIcon } from "@/components/icons/whatsapp-icon"
import { motion, useScroll, useMotionValueEvent } from "motion/react"

const WHATSAPP_HERO =
  "https://wa.me/5492216714779?text=Hola%2C%20quiero%20conocer%20el%20Sistema%20Kore%20para%20mi%20negocio"

export function HeroSection() {
  const [isSwitched, setIsSwitched] = useState(false)
  const [typedCount, setTypedCount] = useState(0)
  const [dotLanded, setDotLanded] = useState(false)
  const [oreWidth, setOreWidth] = useState(0)
  const oreRef = useRef<HTMLSpanElement>(null)

  // Scroll trigger: activa la animación completa con cualquier scroll > 20px
  const { scrollY } = useScroll()
  useMotionValueEvent(scrollY, "change", (latest) => {
    if (latest > 20) {
      setIsSwitched(true)
    } else if (latest <= 5) {
      setIsSwitched(false)
    }
  })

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
      className="relative min-h-[100svh] w-full overflow-hidden flex flex-col justify-center items-center pt-20 pb-10 px-4"
      style={{
        background: "radial-gradient(circle at 50% 42%, #0E6BA5 0%, #0A5A8C 78%)",
      }}
    >
      {/* CAPA NEGRA (INTERRUPTOR): Onda circular que se expande a pantalla completa */}
      <motion.div
        animate={{
          clipPath: isSwitched ? "circle(150% at 50% 42%)" : "circle(0% at 50% 42%)",
        }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1], delay: isSwitched ? 0.08 : 0 }}
        className="absolute inset-0 bg-[#0A0A0A] pointer-events-none z-0"
      />

      {/* CONTENIDO EDITORIAL DE LA PORTADA */}
      <div className="relative z-10 w-full max-w-5xl mx-auto flex flex-col items-center text-center -translate-y-2 sm:-translate-y-4 select-none">

        {/* TÍTULO kore. / k. CON INTERRUPTOR Y KERNING NATURAL */}
        <motion.div
          animate={{ x: isSwitched ? oreWidth / 2 : 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="relative inline-flex items-baseline justify-center px-2 sm:px-4"
        >
          <h1
            onClick={() => setIsSwitched((prev) => !prev)}
            className="text-[5.5rem] xs:text-[6.5rem] sm:text-[9rem] md:text-[11.5rem] lg:text-[14rem] font-heading font-bold tracking-tighter leading-none text-white flex items-baseline cursor-pointer antialiased"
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
              <motion.span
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
              className={`inline-block transition-colors duration-400 ${
                isSwitched
                  ? "text-[#38BDF8] drop-shadow-[0_0_26px_rgba(56,189,248,0.95)]"
                  : "text-white"
              }`}
            >
              .
            </motion.span>
          </h1>
        </motion.div>

        {/* MANIFIESTO, BOTÓN WHATSAPP Y ENLACE EXPLORAR */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: dotLanded ? 1 : 0, y: dotLanded ? 0 : 14 }}
          transition={{ duration: 0.5, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col items-center text-center mt-5 sm:mt-7 max-w-xl mx-auto"
        >
          <p
            className={`text-sm sm:text-base lg:text-lg font-medium tracking-tight leading-snug mb-5 px-4 max-w-lg transition-colors duration-500 ${
              isSwitched ? "text-[#A1A1AA]" : "text-white/90"
            }`}
          >
            No hago páginas sueltas. Instalo el sistema que hace que tu negocio sea la primera opción en tu ciudad.
          </p>

          <motion.a
            href={WHATSAPP_HERO}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className={`relative inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl text-white text-sm font-semibold tracking-wide transition-all duration-500 ${
              isSwitched
                ? "bg-[#0A5A8C] hover:bg-[#1E90FF] shadow-[0_0_28px_rgba(10,90,140,0.45)] border-t border-t-[#38BDF8]/50 border-x border-x-[#38BDF8]/20 border-b border-b-[#0A5A8C]/50"
                : "bg-[#0A0A0A] shadow-[0_8px_30px_rgba(0,0,0,0.5)] border border-white/20 hover:border-white/40"
            }`}
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#10B981] opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#10B981]" />
            </span>
            <WhatsAppIcon size={18} className="text-white relative z-10" />
            <span>Consultar por WhatsApp</span>
          </motion.a>

          {/* Enlace sutil "Explorar el sistema ↓" hacia #problema */}
          <a
            href="#problema"
            className={`group inline-flex items-center gap-1.5 text-xs sm:text-sm font-mono tracking-wider mt-4 transition-colors duration-300 ${
              isSwitched
                ? "text-[#A1A1AA] hover:text-[#38BDF8]"
                : "text-white/70 hover:text-white"
            }`}
          >
            <span>Explorar el sistema</span>
            <span className="text-[#38BDF8] transition-transform duration-200 group-hover:translate-y-0.5">
              ↓
            </span>
          </a>
        </motion.div>

      </div>
    </section>
  )
}



