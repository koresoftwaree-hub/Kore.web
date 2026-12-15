"use client"

import { useState, useRef, useEffect } from "react"
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
  useMotionValueEvent,
  useInView,
} from "motion/react"
import { Search } from "lucide-react"

interface Scenario {
  id: string
  badge: string
  title: string
  copy: string
  statValue: string
  statPrefix?: string
  statSuffix?: string
  statAccent: string
  statLabel: string
}

const scenarios: Scenario[] = [
  {
    id: "01",
    badge: "Instagram",
    title: "Dependés del algoritmo de Instagram",
    copy: "Tus publicaciones llegan solo al 5% de tus seguidores. Quien necesita tu servicio urgente no mira historias: busca en Google o en el mapa.",
    statValue: "5",
    statSuffix: "%",
    statAccent: "text-[#EF4444]",
    statLabel: "Alcance orgánico real",
  },
  {
    id: "02",
    badge: "Google Maps",
    title: "Tu ficha de Maps está abandonada",
    copy: "Horarios viejos, pocas reseñas y fotos al azar. El algoritmo te entierra en el puesto #18 y le entrega el cliente al local de la otra cuadra.",
    statPrefix: "#",
    statValue: "18",
    statAccent: "text-[#EF4444]",
    statLabel: 'Invisible en "cerca de mí"',
  },
  {
    id: "03",
    badge: "Google e IA",
    title: "No existís en Google (ni en los nuevos asistentes)",
    copy: "Cuando alguien busca en Google qué contratar hoy en tu zona, sin una web rápida y bien armada directamente no aparecés —y tampoco te recomiendan herramientas como ChatGPT o Gemini.",
    statValue: "0",
    statAccent: "text-[#EF4444]",
    statLabel: "Presencia en búsquedas",
  },
]

function InstagramGraphic({ isSwitched }: { isSwitched: boolean }) {
  return (
    <div
      className={`p-7 xl:p-9 rounded-2xl border transition-colors duration-500 space-y-7 ${
        isSwitched
          ? "bg-[#0E0E0E] border-[#2A2A2A]"
          : "bg-black/35 border-white/20"
      }`}
    >
      {/* Bloque contraste: 5% vs 95% */}
      <div className="grid grid-cols-2 gap-5">
        <div
          className={`p-5 xl:p-6 rounded-xl border transition-colors duration-500 ${
            isSwitched
              ? "bg-[#141414] border-[#2A2A2A]"
              : "bg-black/30 border-white/10"
          }`}
        >
          <div className="flex items-center gap-2 mb-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#38BDF8]" />
            <span
              className={`font-mono text-xs uppercase tracking-wider ${
                isSwitched ? "text-[#A1A1AA]" : "text-white/80"
              }`}
            >
              Alcance activo
            </span>
          </div>
          <div className="font-heading text-5xl xl:text-6xl font-bold text-white">
            5%
          </div>
          <p
            className={`text-sm mt-2 transition-colors duration-500 ${
              isSwitched ? "text-[#A1A1AA]" : "text-white/75"
            }`}
          >
            Alcance orgánico activo
          </p>
        </div>

        <div
          className={`p-5 xl:p-6 rounded-xl border transition-colors duration-500 ${
            isSwitched
              ? "bg-[#181212] border-[#EF4444]/30"
              : "bg-red-950/25 border-[#EF4444]/30"
          }`}
        >
          <div className="flex items-center gap-2 mb-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#EF4444]" />
            <span className="font-mono text-xs uppercase tracking-wider text-[#EF4444]">
              Bloqueado
            </span>
          </div>
          <div className="font-heading text-5xl xl:text-6xl font-bold text-[#EF4444]">
            95%
          </div>
          <p className="text-sm text-zinc-300 mt-2">
            Bloqueado por el algoritmo
          </p>
        </div>
      </div>

      {/* Grilla abierta de datos en tipografía clara y legible */}
      <div
        className={`pt-6 border-t space-y-4 font-mono text-xs xl:text-sm transition-colors duration-500 ${
          isSwitched ? "border-[#2A2A2A]" : "border-white/15"
        }`}
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 py-1">
          <span
            className={`transition-colors duration-500 ${
              isSwitched ? "text-[#A1A1AA]" : "text-white/75"
            }`}
          >
            De cada 1.000 seguidores
          </span>
          <span className="text-white font-semibold text-sm xl:text-base">
            Solo 50 ven tu contenido
          </span>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 py-1">
          <span
            className={`transition-colors duration-500 ${
              isSwitched ? "text-[#A1A1AA]" : "text-white/75"
            }`}
          >
            Intención de compra
          </span>
          <span className="text-[#EF4444] font-semibold text-sm xl:text-base">
            Baja (Feed de entretenimiento / Ocio)
          </span>
        </div>
      </div>
    </div>
  )
}

function MapsGraphic({ isSwitched }: { isSwitched: boolean }) {
  return (
    <div
      className={`space-y-5 p-7 xl:p-8 rounded-2xl border transition-colors duration-500 ${
        isSwitched
          ? "bg-[#0E0E0E] border-[#2A2A2A]"
          : "bg-black/35 border-white/20"
      }`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs xl:text-sm font-mono">
        <span className="text-white flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-[#38BDF8] animate-pulse" />
          Ruta de búsqueda con urgencia de compra
        </span>
        <span
          className={`text-xs font-mono transition-colors duration-500 ${
            isSwitched ? "text-[#A1A1AA]" : "text-white/75"
          }`}
        >
          Radio de intención: 500m
        </span>
      </div>

      <div className="w-full bg-black/40 border border-white/5 rounded-xl p-5 xl:p-6 overflow-hidden">
        <svg viewBox="0 0 420 165" className="w-full h-auto overflow-visible">
          <defs>
            <linearGradient id="route-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#38BDF8" />
              <stop offset="100%" stopColor="#10B981" />
            </linearGradient>
          </defs>

          {/* Grid lines simulating map streets */}
          <line
            x1="20"
            y1="42"
            x2="400"
            y2="42"
            stroke={isSwitched ? "#1E1E1E" : "rgba(255,255,255,0.08)"}
            strokeWidth="1"
            strokeDasharray="3 3"
          />
          <line
            x1="20"
            y1="82"
            x2="400"
            y2="82"
            stroke={isSwitched ? "#1E1E1E" : "rgba(255,255,255,0.08)"}
            strokeWidth="1"
            strokeDasharray="3 3"
          />
          <line
            x1="20"
            y1="125"
            x2="400"
            y2="125"
            stroke={isSwitched ? "#1E1E1E" : "rgba(255,255,255,0.08)"}
            strokeWidth="1"
            strokeDasharray="3 3"
          />
          <line
            x1="135"
            y1="18"
            x2="135"
            y2="148"
            stroke={isSwitched ? "#1E1E1E" : "rgba(255,255,255,0.08)"}
            strokeWidth="1"
            strokeDasharray="3 3"
          />
          <line
            x1="270"
            y1="18"
            x2="270"
            y2="148"
            stroke={isSwitched ? "#1E1E1E" : "rgba(255,255,255,0.08)"}
            strokeWidth="1"
            strokeDasharray="3 3"
          />

          {/* Dashed bypassed connection to #18 */}
          <path
            d="M 58 82 Q 155 135 235 125"
            fill="none"
            stroke="#EF4444"
            strokeWidth="1.75"
            strokeDasharray="4 4"
            opacity="0.55"
          />

          {/* Active Route connecting directly to Competitor */}
          <motion.path
            d="M 58 82 Q 185 26 340 56"
            fill="none"
            stroke="url(#route-gradient)"
            strokeWidth="3"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          />

          {/* Node 1: User Search */}
          <circle cx="58" cy="82" r="9" fill="#0A5A8C" stroke="#38BDF8" strokeWidth="2.5" />
          <circle cx="58" cy="82" r="3" fill="#FFFFFF" />
          <text
            x="58"
            y="108"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="11.5"
            fontFamily="var(--font-mono)"
            fontWeight="bold"
          >
            Cliente
          </text>
          <text
            x="58"
            y="121"
            textAnchor="middle"
            fill="#38BDF8"
            fontSize="9.5"
            fontFamily="var(--font-mono)"
          >
            &quot;cerca de mí&quot;
          </text>

          {/* Node 2: Your business (bypassed) */}
          <circle cx="235" cy="125" r="8.5" fill="#18181B" stroke="#EF4444" strokeWidth="2" />
          <text x="235" y="129" textAnchor="middle" fill="#EF4444" fontSize="10.5" fontWeight="bold">
            ✕
          </text>
          <text
            x="235"
            y="150"
            textAnchor="middle"
            fill="#EF4444"
            fontSize="11"
            fontFamily="var(--font-mono)"
            fontWeight="600"
          >
            Tu local (#18 Omitido)
          </text>

          {/* Node 3: Competitor (chosen) */}
          <circle cx="340" cy="56" r="10" fill="#052E16" stroke="#10B981" strokeWidth="2.5" />
          <text x="340" y="60.5" textAnchor="middle" fill="#10B981" fontSize="11.5" fontWeight="bold">
            ✓
          </text>
          <text
            x="340"
            y="26"
            textAnchor="middle"
            fill="#10B981"
            fontSize="11.5"
            fontFamily="var(--font-mono)"
            fontWeight="bold"
          >
            Competencia · 4.8★
          </text>
          <text
            x="340"
            y="39"
            textAnchor="middle"
            fill="#38BDF8"
            fontSize="9.5"
            fontFamily="var(--font-mono)"
          >
            (Puesto #1 Maps)
          </text>
        </svg>
      </div>

      <div
        className={`flex items-center justify-between text-xs xl:text-sm font-mono pt-4 border-t transition-colors duration-500 ${
          isSwitched ? "border-[#2A2A2A] text-zinc-400" : "border-white/15 text-white/80"
        }`}
      >
        <span>Resultado:</span>
        <span className="text-[#EF4444] font-semibold text-right">
          El cliente se va con quien figura en el Top 3 de Maps
        </span>
      </div>
    </div>
  )
}

function GoogleAiGraphic({ isSwitched }: { isSwitched: boolean }) {
  return (
    <div
      className={`space-y-5 p-7 xl:p-8 rounded-2xl border transition-colors duration-500 font-mono text-xs xl:text-sm ${
        isSwitched
          ? "bg-[#0E0E0E] border-[#2A2A2A]"
          : "bg-black/35 border-white/20"
      }`}
    >
      {/* Simulated Search Bar */}
      <div
        className={`p-4 rounded-xl border flex items-center gap-3 transition-colors duration-500 ${
          isSwitched ? "bg-[#141414] border-[#2A2A2A]" : "bg-black/40 border-white/10"
        }`}
      >
        <Search size={17} className="text-[#38BDF8] shrink-0" />
        <span className="text-white font-medium text-xs xl:text-sm truncate">
          &quot;mejor [servicio] en mi zona&quot;
        </span>
        <span className="ml-auto text-[11px] text-[#38BDF8] bg-[#0A5A8C]/20 border border-[#38BDF8]/30 px-2.5 py-1 rounded shrink-0">
          Google + IA Scan
        </span>
      </div>

      {/* Results simulation */}
      <div className="space-y-3.5">
        {/* Result #1: Competitor */}
        <div
          className={`p-4 xl:p-5 rounded-xl border transition-colors duration-500 ${
            isSwitched ? "bg-[#121212] border-[#2A2A2A]" : "bg-black/30 border-white/10"
          }`}
        >
          <div className="flex items-center justify-between text-[11px] mb-1.5">
            <span className="text-[#10B981] font-semibold flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#10B981]" />
              Puesto #1 Google · Web propia
            </span>
            <span className="text-[#10B981] bg-[#10B981]/10 border border-[#10B981]/25 px-2 py-0.5 rounded font-bold">
              92% de los clics
            </span>
          </div>
          <div className="text-white font-semibold text-sm xl:text-base mb-1">
            Competidor Local · 4.9★ (120+ reseñas)
          </div>
          <div className={`text-xs leading-relaxed ${isSwitched ? "text-[#A1A1AA]" : "text-white/75"}`}>
            Web ultrarrápida indexada con Schema.org + Google Maps sincronizado.
          </div>
        </div>

        {/* Result #2: Your business omitted */}
        <div
          className={`p-4 xl:p-5 rounded-xl border transition-colors duration-500 ${
            isSwitched
              ? "bg-[#181212] border-[#EF4444]/35"
              : "bg-red-950/25 border-[#EF4444]/35"
          }`}
        >
          <div className="flex items-center justify-between text-[11px] mb-1.5">
            <span className="text-[#EF4444] font-semibold flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#EF4444]" />
              Tu negocio
            </span>
            <span className="text-[#EF4444] bg-[#EF4444]/10 border border-[#EF4444]/30 px-2 py-0.5 rounded font-bold">
              Sin web indexada · Omitido
            </span>
          </div>
          <div className="text-zinc-200 text-xs xl:text-sm leading-relaxed">
            Omitido en Google y asistentes IA (ChatGPT / Gemini). Sin web rápida, las IA no tienen cómo leer tus datos para recomendarte.
          </div>
        </div>
      </div>

      {/* Diagnosis Footer */}
      <div
        className={`flex items-center justify-between text-xs xl:text-sm font-mono pt-4 border-t transition-colors duration-500 ${
          isSwitched ? "border-[#2A2A2A] text-zinc-400" : "border-white/15 text-white/80"
        }`}
      >
        <span>Presencia en asistentes:</span>
        <span className="text-[#EF4444] font-semibold text-right">
          0 recomendaciones generadas
        </span>
      </div>
    </div>
  )
}

function ProblemHeader({ isSwitched }: { isSwitched: boolean }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className="text-center max-w-3xl mx-auto mb-12 lg:mb-16"
    >
      <span
        className={`text-xs font-mono uppercase tracking-widest px-3.5 py-1 rounded-full inline-block mb-4 transition-colors duration-500 ${
          isSwitched
            ? "text-[#38BDF8] bg-[#0A5A8C]/15 border border-[#38BDF8]/30 shadow-[0_0_15px_rgba(10,90,140,0.25)]"
            : "text-white bg-white/10 border border-white/25"
        }`}
      >
        EL PROBLEMA
      </span>
      <h2
        className="text-2xl sm:text-4xl font-bold text-white tracking-tight mb-3"
        style={{ fontFamily: "var(--font-heading)" }}
      >
        Por qué los negocios con buen producto siguen perdiendo clientes todos los días
      </h2>
      <p
        className={`text-sm sm:text-base leading-relaxed transition-colors duration-500 ${
          isSwitched ? "text-[#A1A1AA]" : "text-white/85"
        }`}
      >
        Tener calidad y local a la calle ya no alcanza si cuando te buscan en el celular aparecés invisible.
      </p>
    </motion.div>
  )
}

function MobileProblemView({ isSwitched }: { isSwitched: boolean }) {
  const mobileContainerRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: mobileContainerRef,
    offset: ["start 75%", "end 55%"],
  })

  // Progreso perimetral por cada bloque: nace en el número superior, rodea ambos lados y se vuelve a unir en el número siguiente
  const path0 = useTransform(scrollYProgress, [0.02, 0.34], [0, 1])
  const path1 = useTransform(scrollYProgress, [0.34, 0.67], [0, 1])
  const path2 = useTransform(scrollYProgress, [0.67, 0.98], [0, 1])
  const blockPaths = [path0, path1, path2]

  const [activeItems, setActiveItems] = useState({
    0: false,
    1: false,
    2: false,
  })

  // Evita re-renders innecesarios durante el scroll: solo actualiza cuando cambia un umbral
  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    const next0 = latest >= 0.02
    const next1 = latest >= 0.34
    const next2 = latest >= 0.67
    setActiveItems((prev) =>
      prev[0] === next0 && prev[1] === next1 && prev[2] === next2
        ? prev
        : { 0: next0, 1: next1, 2: next2 }
    )
  })

  const activeStroke = isSwitched ? "#38BDF8" : "#FFFFFF"
  const baseStroke = isSwitched ? "#262626" : "rgba(255,255,255,0.16)"

  return (
    <div ref={mobileContainerRef} className="lg:hidden relative pt-6 pb-4">
      <div className="flex flex-col max-w-md mx-auto">
        {scenarios.map((item, index) => {
          const isActive = activeItems[index as 0 | 1 | 2]
          const segmentProgress = blockPaths[index]

          return (
            <div
              key={item.id}
              className="relative px-6 sm:px-8 pt-12 pb-12 flex flex-col items-center text-center"
            >
              {/* Nodo numérico superior (punto de partida y reconexión del recorrido cuadrado) */}
              <div
                className={`absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full flex items-center justify-center font-mono text-xs font-bold transition-all duration-500 border ${
                  isActive
                    ? "bg-[#0A5A8C] border-[#38BDF8] text-white shadow-[0_0_20px_rgba(56,189,248,0.85)] scale-110"
                    : "bg-[#141416] border-[#2A2A2A] text-zinc-600 scale-100"
                }`}
              >
                {item.id}
              </div>

              {/* Recorrido cuadrado perimetral: parte desde el número arriba, baja por izquierda y derecha sin tocar las letras, y se vuelve a unir abajo */}
              <svg
                viewBox="0 0 100 100"
                preserveAspectRatio="none"
                className="absolute inset-0 w-full h-full pointer-events-none z-10 overflow-visible"
                aria-hidden="true"
              >
                <rect
                  x="0.5"
                  y="0.5"
                  width="99"
                  height="99"
                  fill="none"
                  stroke={baseStroke}
                  strokeWidth="1.25"
                  vectorEffect="non-scaling-stroke"
                />

                {/* Mitad izquierda */}
                <motion.path
                  d="M 50 0.5 L 0.5 0.5 L 0.5 99.5 L 50 99.5"
                  fill="none"
                  stroke={activeStroke}
                  strokeWidth="2"
                  vectorEffect="non-scaling-stroke"
                  style={{ pathLength: segmentProgress }}
                />

                {/* Mitad derecha */}
                <motion.path
                  d="M 50 0.5 L 99.5 0.5 L 99.5 99.5 L 50 99.5"
                  fill="none"
                  stroke={activeStroke}
                  strokeWidth="2"
                  vectorEffect="non-scaling-stroke"
                  style={{ pathLength: segmentProgress }}
                />
              </svg>

              {/* Contenido textual centrado limpio dentro del perímetro */}
              <div
                className={`relative z-10 flex flex-col items-center transition-all duration-[450ms] ease-out ${
                  isActive ? "opacity-100" : "opacity-35"
                }`}
              >
                <div
                  className={`font-heading text-6xl sm:text-7xl font-bold tracking-tight mb-1.5 transition-all duration-500 ${
                    isActive ? "text-white scale-105" : "text-zinc-600 scale-100"
                  }`}
                  style={{ fontFamily: "var(--font-heading)" }}
                >
                  {item.statPrefix && (
                    <span className={isActive ? item.statAccent : "text-zinc-600"}>
                      {item.statPrefix}
                    </span>
                  )}
                  {item.statValue}
                  {item.statSuffix && (
                    <span className={isActive ? item.statAccent : "text-zinc-600"}>
                      {item.statSuffix}
                    </span>
                  )}
                </div>

                <div
                  className={`font-mono text-xs uppercase tracking-widest mb-4 transition-colors duration-500 ${
                    isActive
                      ? isSwitched
                        ? "text-[#38BDF8]"
                        : "text-white font-medium"
                      : "text-zinc-600"
                  }`}
                >
                  {item.statLabel}
                </div>

                <h3
                  className={`font-heading text-xl sm:text-2xl font-bold mb-2.5 tracking-tight max-w-xs sm:max-w-sm transition-colors duration-500 ${
                    isActive ? "text-white" : "text-zinc-500"
                  }`}
                  style={{ fontFamily: "var(--font-heading)" }}
                >
                  {item.title}
                </h3>

                <p
                  className={`text-sm sm:text-base leading-relaxed max-w-xs sm:max-w-sm transition-colors duration-500 ${
                    isActive
                      ? isSwitched
                        ? "text-[#A1A1AA]"
                        : "text-white/85"
                      : "text-zinc-600"
                  }`}
                >
                  {item.copy}
                </p>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

function DesktopProblemView({
  activeIndex,
  setActiveIndex,
  isSwitched,
}: {
  activeIndex: number
  setActiveIndex: (i: number | ((prev: number) => number)) => void
  isSwitched: boolean
}) {
  const desktopRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(desktopRef, { amount: 0.25 })
  const [isPaused, setIsPaused] = useState(false)

  useEffect(() => {
    if (!isInView || isPaused) return
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % scenarios.length)
    }, 5500)
    return () => clearInterval(interval)
  }, [isInView, isPaused, setActiveIndex])

  const activeScenario = scenarios[activeIndex]

  return (
    <div
      ref={desktopRef}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="hidden lg:grid lg:grid-cols-12 lg:gap-12 xl:gap-14 lg:items-start"
    >
      {/* Left: 5 cols - Stacked editorial rows */}
      <div
        className={`lg:col-span-5 border-t transition-colors duration-500 ${
          isSwitched ? "border-[#2A2A2A]" : "border-white/20"
        }`}
      >
        {scenarios.map((item, index) => {
          const isActive = activeIndex === index
          return (
            <div
              key={item.id}
              onClick={() => setActiveIndex(index)}
              className={`py-8 border-b cursor-pointer transition-all duration-200 relative pl-6 ${
                isSwitched ? "border-[#2A2A2A]" : "border-white/20"
              } ${isActive ? "opacity-100" : "opacity-45 hover:opacity-75"}`}
            >
              {isActive && (
                <motion.div
                  layoutId="problem-active-bar"
                  className={`absolute left-0 top-0 bottom-0 w-[2px] ${
                    isSwitched
                      ? "bg-[#38BDF8] shadow-[0_0_12px_rgba(56,189,248,0.8)]"
                      : "bg-white shadow-[0_0_12px_rgba(255,255,255,0.8)]"
                  }`}
                  transition={{ type: "spring", stiffness: 380, damping: 28 }}
                />
              )}

              <div className="flex items-center gap-3 mb-2.5">
                <span
                  className={`font-mono text-xs font-semibold ${
                    isSwitched ? "text-[#38BDF8]" : "text-white"
                  }`}
                >
                  {item.id}
                </span>
                <span
                  className={`font-mono text-[11px] uppercase tracking-wider transition-colors duration-500 ${
                    isSwitched ? "text-[#A1A1AA]" : "text-white/70"
                  }`}
                >
                  {item.badge}
                </span>
              </div>

              <h3
                className="font-heading text-xl xl:text-2xl font-bold text-white mb-2 tracking-tight"
                style={{ fontFamily: "var(--font-heading)" }}
              >
                {item.title}
              </h3>

              <p
                className={`text-sm leading-relaxed transition-colors duration-500 ${
                  isSwitched ? "text-[#A1A1AA]" : "text-white/85"
                }`}
              >
                {item.copy}
              </p>
            </div>
          )
        })}
      </div>

      {/* Right: 7 cols - Enlarged visual visor */}
      <div className="lg:col-span-7 lg:sticky lg:top-28">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeIndex}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="pt-2"
          >
            {/* Giant protagonist stat */}
            <div
              className={`mb-6 pb-6 border-b transition-colors duration-500 ${
                isSwitched ? "border-[#2A2A2A]" : "border-white/20"
              }`}
            >
              <div
                className="font-heading text-6xl xl:text-7xl font-bold tracking-tight text-white mb-1"
                style={{ fontFamily: "var(--font-heading)" }}
              >
                {activeScenario.statPrefix && (
                  <span className={activeScenario.statAccent}>{activeScenario.statPrefix}</span>
                )}
                {activeScenario.statValue}
                {activeScenario.statSuffix && (
                  <span className={activeScenario.statAccent}>{activeScenario.statSuffix}</span>
                )}
              </div>
              <div
                className={`text-lg font-semibold transition-colors duration-500 ${
                  isSwitched ? "text-[#38BDF8]" : "text-white"
                }`}
              >
                {activeScenario.statLabel}
              </div>
            </div>

            {/* Graphic */}
            {activeIndex === 0 && <InstagramGraphic isSwitched={isSwitched} />}
            {activeIndex === 1 && <MapsGraphic isSwitched={isSwitched} />}
            {activeIndex === 2 && <GoogleAiGraphic isSwitched={isSwitched} />}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  )
}

export function ProblemSection({ isSwitched }: { isSwitched: boolean }) {
  const [activeIndex, setActiveIndex] = useState<number>(0)

  return (
    <section
      id="problema"
      className={`py-24 px-6 lg:px-12 border-t transition-colors duration-500 bg-transparent relative ${
        isSwitched ? "border-[#2A2A2A]" : "border-white/20"
      }`}
    >
      <div className="max-w-6xl mx-auto">
        <ProblemHeader isSwitched={isSwitched} />
        <MobileProblemView isSwitched={isSwitched} />
        <DesktopProblemView
          activeIndex={activeIndex}
          setActiveIndex={setActiveIndex}
          isSwitched={isSwitched}
        />
      </div>
    </section>
  )
}