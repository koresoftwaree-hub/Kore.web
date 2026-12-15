"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "motion/react"
import {
  Lock,
  MapPin,
  Star,
  Navigation,
  Check,
  ChevronLeft,
  ChevronRight,
} from "lucide-react"
import { FaWhatsapp } from "react-icons/fa"

interface CaseItem {
  id: string
  name: string
  category: string
  zone: string
  domain: string
  mapsRating: string
  mapsTag: string
  summary: string
}

const UNIFIED_TAG = "Sistema Kore Activo"

const cases: CaseItem[] = [
  {
    id: "01",
    name: "D'Arcangelo Automotores",
    category: "Concesionaria Multimarca",
    zone: "Olmos, La Plata",
    domain: "darcangeloautomotores.com.ar",
    mapsRating: "5.0",
    mapsTag: "Av. 44 y 189 · Abierto",
    summary:
      "Implementación completa de su web con catálogo móvil, página /links propia, ficha de Google Maps optimizada, botones directos a WhatsApp y placa NFC para reseñas.",
  },
  {
    id: "02",
    name: "Espinosa Equipamientos",
    category: "Equipamientos Vehiculares",
    zone: "Av. 44, La Plata",
    domain: "espinosaequipamientos.com.ar",
    mapsRating: "4.9",
    mapsTag: "Av. 44 y 143 · Verificado",
    summary:
      "Implementación completa de su vidriera web, menú /links propio, perfil de Google Maps optimizado, botones directos a WhatsApp y placa NFC en mostrador para reseñas.",
  },
]

const sharedDeliverables = [
  "Web propia + /links",
  "Placa NFC + QR para reseñas",
  "Google Maps optimizado",
  "Botones directos a WhatsApp",
  "Google y agentes IA",
]

function CaseVisualPreview({ item }: { item: CaseItem }) {
  return (
    <div className="relative pt-2 pb-6 pr-2 sm:pr-4 select-none">
      {/* Ventana de navegador minimalista */}
      <div className="rounded-2xl border border-[#2A2A2A] bg-[#111113] overflow-hidden shadow-[0_18px_40px_rgba(0,0,0,0.65)] group-hover:border-[#38BDF8]/40 transition-colors duration-300">
        {/* Barra superior del navegador */}
        <div className="px-4 py-2.5 bg-[#161619] border-b border-white/5 flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5 shrink-0">
            <span className="w-2 h-2 rounded-full bg-white/15" />
            <span className="w-2 h-2 rounded-full bg-white/15" />
            <span className="w-2 h-2 rounded-full bg-white/15" />
          </div>

          <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-black/50 border border-white/5 max-w-[195px] sm:max-w-[250px] truncate">
            <Lock size={10} className="text-[#38BDF8] shrink-0" />
            <span className="font-mono text-[10px] sm:text-[11px] text-white/85 truncate">
              {item.domain}
            </span>
          </div>

          <span className="font-mono text-[10px] text-[#38BDF8] shrink-0">
            Online
          </span>
        </div>

        {/* Interior de la vista previa del sitio */}
        <div className="p-5 sm:p-6 bg-[radial-gradient(circle_at_top_left,rgba(10,90,140,0.28),transparent_65%)] space-y-4">
          <div className="flex items-center justify-between gap-2">
            <span className="font-mono text-[10px] uppercase tracking-widest text-[#38BDF8] bg-[#0A5A8C]/20 border border-[#38BDF8]/30 px-2 py-0.5 rounded">
              {UNIFIED_TAG}
            </span>
            <span className="font-mono text-[10px] text-[#A1A1AA] shrink-0">
              {item.zone}
            </span>
          </div>

          <div>
            <div
              className="text-lg sm:text-xl font-bold text-white tracking-tight"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              {item.name}
            </div>
            <div className="text-xs text-[#A1A1AA] mt-0.5">
              {item.category}
            </div>
          </div>

          {/* Simulación de barra de acción directa en el sitio */}
          <div className="pt-1 flex items-center gap-2">
            <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#0A5A8C] text-white text-[11px] font-semibold border border-[#38BDF8]/30">
              <FaWhatsapp className="w-3.5 h-3.5" />
              <span>Escribir por WhatsApp</span>
            </div>
          </div>
        </div>
      </div>

      {/* Tarjeta flotante superpuesta de Google Maps */}
      <div className="absolute right-0 bottom-0 w-[205px] sm:w-[235px] rounded-xl border border-[#38BDF8]/35 bg-[#0D1117] p-3 shadow-[0_12px_30px_rgba(0,0,0,0.85)] group-hover:-translate-y-1 transition-transform duration-300">
        <div className="flex items-center justify-between gap-2 mb-1.5">
          <div className="flex items-center gap-1.5">
            <div className="w-5 h-5 rounded-md bg-[#0A5A8C]/30 border border-[#38BDF8]/40 flex items-center justify-center text-[#38BDF8]">
              <MapPin size={11} />
            </div>
            <span className="font-mono text-[10px] font-semibold text-white">
              Google Maps
            </span>
          </div>

          <div className="flex items-center gap-1 text-[11px] font-mono font-bold text-amber-400">
            <span>{item.mapsRating}</span>
            <Star size={11} className="fill-amber-400 text-amber-400" />
          </div>
        </div>

        <div className="flex items-center justify-between gap-2 text-[10px] font-mono text-[#A1A1AA]">
          <span className="truncate">{item.mapsTag}</span>
          <span className="inline-flex items-center gap-1 text-[#38BDF8] shrink-0">
            <Navigation size={9} />
            Ruta
          </span>
        </div>
      </div>
    </div>
  )
}

function CaseShowcaseBlock({ item }: { item: CaseItem }) {
  return (
    <article className="group flex flex-col justify-between h-full">
      <div>
        <CaseVisualPreview item={item} />

        <div className="mt-5">
          <div className="flex items-center gap-2.5 mb-2 font-mono text-xs">
            <span className="text-[#38BDF8] font-bold">{item.id}</span>
            <span className="text-[#2A2A2A]">•</span>
            <span className="text-[#A1A1AA]">{item.category}</span>
          </div>

          <h3
            className="text-xl sm:text-2xl font-bold text-white tracking-tight mb-2.5"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            {item.name}
          </h3>

          <p className="text-sm sm:text-base text-[#A1A1AA] leading-relaxed">
            {item.summary}
          </p>
        </div>
      </div>
    </article>
  )
}

export function CasesSection() {
  const [activeSlide, setActiveSlide] = useState(0)
  const [direction, setDirection] = useState(1)

  const goToSlide = (nextIndex: number) => {
    if (nextIndex === activeSlide || nextIndex < 0 || nextIndex >= cases.length) {
      return
    }
    setDirection(nextIndex > activeSlide ? 1 : -1)
    setActiveSlide(nextIndex)
  }

  return (
    <section
      id="casos"
      className="scroll-mt-20 py-24 px-6 lg:px-12 border-t border-[#2A2A2A] bg-[#0A0A0A] relative overflow-hidden"
    >
      <div className="max-w-6xl mx-auto relative z-10">
        {/* Encabezado */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="text-center max-w-2xl mx-auto mb-14 lg:mb-16"
        >
          <span className="text-xs font-mono uppercase tracking-widest text-[#38BDF8] bg-[#0A5A8C]/15 border border-[#38BDF8]/30 px-3.5 py-1 rounded-full inline-block mb-4 shadow-[0_0_15px_rgba(10,90,140,0.25)]">
            Casos Reales
          </span>
          <h2
            className="text-2xl sm:text-4xl font-bold text-white tracking-tight mb-3"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            Negocios locales que ya tienen su sistema activo
          </h2>
          <p className="text-sm sm:text-base text-[#A1A1AA]">
            Así se ve un comercio cuando conecta su web propia, Google Maps y WhatsApp en un mismo lugar.
          </p>
        </motion.div>

        {/* Vista Mobile: Carrusel estricto de 1 tarjeta por vez (cero asomo) */}
        <div className="lg:hidden max-w-md mx-auto">
          <div className="overflow-hidden">
            <AnimatePresence mode="wait" initial={false} custom={direction}>
              <motion.div
                key={cases[activeSlide].id}
                custom={direction}
                initial={{ opacity: 0, x: direction > 0 ? 36 : -36 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: direction > 0 ? -36 : 36 }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.2}
                onDragEnd={(_, info) => {
                  if (info.offset.x < -45 && activeSlide < cases.length - 1) {
                    goToSlide(activeSlide + 1)
                  } else if (info.offset.x > 45 && activeSlide > 0) {
                    goToSlide(activeSlide - 1)
                  }
                }}
                className="w-full touch-pan-y"
              >
                <CaseShowcaseBlock item={cases[activeSlide]} />
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Controles de navegación 1 a 1 */}
          <div className="flex items-center justify-between mt-6 pt-4 border-t border-[#2A2A2A]/70">
            <button
              type="button"
              onClick={() => goToSlide(activeSlide - 1)}
              disabled={activeSlide === 0}
              aria-label="Ver caso anterior"
              className="w-9 h-9 rounded-lg border border-[#2A2A2A] bg-[#121214] flex items-center justify-center text-white disabled:opacity-30 transition-opacity"
            >
              <ChevronLeft size={16} />
            </button>

            <div className="flex items-center gap-2.5">
              {cases.map((item, idx) => {
                const isActive = activeSlide === idx
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => goToSlide(idx)}
                    aria-label={`Ver caso ${item.name}`}
                    className="py-2 px-1 flex items-center focus:outline-none"
                  >
                    <span
                      className={`h-1.5 rounded-full transition-all duration-300 ${
                        isActive
                          ? "w-8 bg-[#38BDF8] shadow-[0_0_10px_rgba(56,189,248,0.8)]"
                          : "w-2.5 bg-[#2A2A2A]"
                      }`}
                    />
                  </button>
                )
              })}
            </div>

            <button
              type="button"
              onClick={() => goToSlide(activeSlide + 1)}
              disabled={activeSlide === cases.length - 1}
              aria-label="Ver siguiente caso"
              className="w-9 h-9 rounded-lg border border-[#2A2A2A] bg-[#121214] flex items-center justify-center text-white disabled:opacity-30 transition-opacity"
            >
              <ChevronRight size={16} />
            </button>
          </div>
        </div>

        {/* Vista Desktop: Grilla abierta de 2 columnas */}
        <div className="hidden lg:grid lg:grid-cols-2 lg:gap-12 items-stretch">
          {cases.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.6,
                delay: idx * 0.12,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <CaseShowcaseBlock item={item} />
            </motion.div>
          ))}
        </div>

        {/* Conjunto unificado de entregables implementados en ambos casos */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="mt-12 lg:mt-16 pt-8 border-t border-[#2A2A2A] flex flex-col items-center text-center"
        >
          <span className="font-mono text-xs uppercase tracking-widest text-[#A1A1AA] mb-5">
            Incluido en ambos proyectos
          </span>

          <div className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3 max-w-4xl">
            {sharedDeliverables.map((feat) => (
              <span
                key={feat}
                className="inline-flex items-center gap-2 text-xs sm:text-sm font-mono text-zinc-200 bg-[#121214] border border-[#2A2A2A] px-3.5 py-2 rounded-xl"
              >
                <Check size={14} className="text-[#38BDF8] shrink-0" />
                <span>{feat}</span>
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}