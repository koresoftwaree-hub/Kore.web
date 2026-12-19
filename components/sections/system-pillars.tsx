"use client"

import { useState, useEffect, useRef } from "react"
import {
  Check,
  Lock,
  MapPin,
  Navigation as NavigationIcon,
  Smartphone,
  Sparkles,
  Link2,
} from "lucide-react"
import { FaWhatsapp } from "react-icons/fa"
import { motion, useInView } from "motion/react"

const pilar1Points = [
  "Dominio propio (.com.ar / .com) con la identidad de tu marca.",
  "Tu propio menú de enlaces (reemplaza Linktree sin pagar abonos ni mostrar marcas ajenas).",
  "Botón directo a tu WhatsApp y guardado rápido de tu teléfono en la agenda del cliente.",
]

const pilar2Points = [
  "Posicionamiento en Google y Google Maps para búsquedas en tu barrio y ciudad.",
  "Alta y verificación en Waze, Apple Maps (iPhone) y los GPS integrados de los autos.",
  "Preparado para que asistentes como ChatGPT o Gemini recomienden tu local cuando pidan referencias.",
]

function WebPhoneMockup() {
  return (
    <div className="w-full rounded-xl bg-[#0C0C0E] border border-white/10 p-4 space-y-2.5 font-mono text-xs">
      {/* Barra simulada de celular con tunegocio.com.ar */}
      <div className="flex items-center justify-between px-3 py-2 rounded-lg bg-black/60 border border-white/10">
        <div className="flex items-center gap-2 truncate">
          <Lock size={12} className="text-[#38BDF8] shrink-0" />
          <span className="text-white font-medium text-[11px] truncate">
            tunegocio.com.ar
          </span>
        </div>
        <span className="text-[10px] text-[#38BDF8] bg-[#0A5A8C]/20 border border-[#38BDF8]/30 px-2 py-0.5 rounded shrink-0">
          En línea
        </span>
      </div>

      {/* Botón directo a WhatsApp simulado */}
      <div className="p-3 rounded-lg bg-[#0A5A8C]/20 border border-[#38BDF8]/30 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <FaWhatsapp className="w-4 h-4 text-white shrink-0" />
          <span className="text-white font-sans text-xs font-semibold">
            Consultar por WhatsApp
          </span>
        </div>
        <span className="text-[10px] text-[#38BDF8] font-bold">1 toque</span>
      </div>

      {/* Acceso rápido /links y agenda */}
      <div className="px-3 py-2.5 rounded-lg bg-white/[0.03] border border-white/10 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Link2 size={13} className="text-[#38BDF8] shrink-0" />
          <span className="text-white/90 font-sans text-xs">
            tunegocio.com.ar/links
          </span>
        </div>
        <span className="text-[10px] text-[#A1A1AA]">Sin abonos</span>
      </div>

      {/* Estado en vivo */}
      <div className="flex items-center justify-between pt-2 border-t border-white/10 text-[11px]">
        <span className="flex items-center gap-1.5 text-white/90">
          <span className="w-1.5 h-1.5 rounded-full bg-[#38BDF8]" />
          Abre al instante · Directo a WhatsApp
        </span>
        <span className="text-[#38BDF8]/80 text-[10px]">Carga inmediata</span>
      </div>
    </div>
  )
}

function ChannelsSyncList() {
  const listRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(listRef, { amount: 0.25 })
  const [activeChannel, setActiveChannel] = useState(0)

  useEffect(() => {
    if (!isInView) return
    const timer = setInterval(() => {
      setActiveChannel((prev) => (prev + 1) % 4)
    }, 2200)
    return () => clearInterval(timer)
  }, [isInView])

  const channels = [
    {
      name: "Google Maps",
      detail: "Búsquedas en tu barrio y ciudad",
      icon: MapPin,
    },
    {
      name: "Waze & GPS Auto",
      detail: "Navegación vehicular en directo",
      icon: NavigationIcon,
    },
    {
      name: "Apple Maps",
      detail: "Ecosistema iPhone y búsquedas Siri",
      icon: Smartphone,
    },
    {
      name: "ChatGPT / Gemini",
      detail: "Recomendación activa en asistentes IA",
      icon: Sparkles,
    },
  ]

  return (
    <div ref={listRef} className="w-full space-y-2 font-mono text-xs">
      {channels.map((channel, i) => {
        const isActive = activeChannel === i
        const Icon = channel.icon
        return (
          <div
            key={channel.name}
            className={`p-2.5 rounded-lg border transition-colors duration-300 flex items-center justify-between ${
              isActive
                ? "bg-[#0A5A8C]/20 border-[#38BDF8]/60 shadow-[0_0_15px_rgba(56,189,248,0.18)]"
                : "bg-[#0C0C0E] border-white/10 opacity-75"
            }`}
          >
            <div className="flex items-center gap-2.5">
              <div
                className={`w-6 h-6 rounded flex items-center justify-center transition-colors ${
                  isActive
                    ? "text-[#38BDF8] bg-[#0A5A8C]/30"
                    : "text-white/60 bg-white/5"
                }`}
              >
                <Icon size={13} />
              </div>
              <div>
                <span
                  className={`text-xs font-semibold font-sans block transition-colors ${
                    isActive ? "text-white" : "text-white/80"
                  }`}
                >
                  {channel.name}
                </span>
                <span className="text-[10px] text-[#A1A1AA] block leading-tight">
                  {channel.detail}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-1.5 text-[10px]">
              <span
                className={`w-1.5 h-1.5 rounded-full transition-colors ${
                  isActive ? "bg-[#38BDF8]" : "bg-white/40"
                }`}
              />
              <span
                className={
                  isActive ? "text-[#38BDF8] font-bold" : "text-white/60"
                }
              >
                {isActive ? "Sincronizado" : "Activo"}
              </span>
            </div>
          </div>
        )
      })}
    </div>
  )
}

export function SystemPillars() {
  const sectionRef = useRef<HTMLElement>(null)
  const isSectionInView = useInView(sectionRef, { amount: 0.1 })

  return (
    <section
      ref={sectionRef}
      id="sistema"
      className="scroll-mt-20 py-24 px-6 lg:px-12 border-t border-[#2A2A2A] bg-[#0A0A0A] relative overflow-hidden"
    >
      <div className="max-w-6xl mx-auto relative z-10">
        {/* Encabezado */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="text-xs font-mono uppercase tracking-widest text-[#38BDF8] bg-[#0A5A8C]/15 border border-[#38BDF8]/30 px-3.5 py-1 rounded-full inline-block mb-4 shadow-[0_0_15px_rgba(10,90,140,0.25)]">
            EL SISTEMA KORE
          </span>
          <h2
            className="text-2xl sm:text-4xl font-bold text-white tracking-tight mb-4"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            Dos motores conectados para que te elijan primero
          </h2>
          <p className="text-sm sm:text-base text-[#A1A1AA] leading-relaxed">
            No hacemos cosas sueltas. Conectamos tu presencia en internet con los mapas y buscadores para que cada búsqueda en tu zona termine en tu WhatsApp.
          </p>
        </motion.div>

        {/* Circuito de 2 Pilares Conectados */}
        <div className="relative grid grid-cols-1 lg:grid-cols-2 gap-0 lg:gap-14 items-stretch">
          {/* Conector central vertical animado en Desktop */}
          <div className="hidden lg:flex absolute left-1/2 top-6 bottom-6 -translate-x-1/2 flex-col items-center justify-between pointer-events-none z-20">
            <div className="w-2.5 h-2.5 rounded-full border border-[#38BDF8] bg-[#0A5A8C] shadow-[0_0_10px_#38BDF8]" />
            <div className="relative w-[1px] flex-1 bg-[#2A2A2A] overflow-hidden my-3">
              <motion.div
                animate={isSectionInView ? { y: ["-100%", "200%"] } : { y: "-100%" }}
                transition={{
                  duration: 2.8,
                  repeat: isSectionInView ? Infinity : 0,
                  ease: "linear",
                }}
                className="absolute top-0 left-0 right-0 h-28 bg-gradient-to-b from-transparent via-[#38BDF8] to-transparent shadow-[0_0_12px_#38BDF8]"
              />
            </div>
            <div className="w-2.5 h-2.5 rounded-full border border-[#38BDF8] bg-[#0A5A8C] shadow-[0_0_10px_#38BDF8]" />
          </div>

          {/* Pilar 01 */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="rounded-2xl border border-[#2A2A2A] bg-[#121212] bg-[radial-gradient(circle_at_top_left,rgba(10,90,140,0.22),transparent_60%)] p-6 sm:p-8 lg:p-9 flex flex-col justify-between hover:border-[#38BDF8]/40 transition-colors duration-300 relative overflow-hidden"
          >
            <div>
              {/* Header badge */}
              <div className="flex items-center justify-between mb-6">
                <span className="font-mono text-xs font-bold text-[#38BDF8] bg-[#0A5A8C]/20 border border-[#38BDF8]/30 px-3 py-1 rounded-full">
                  PILAR 01
                </span>
                <span className="font-mono text-xs text-[#A1A1AA]/60 uppercase tracking-widest">
                  MOTOR DIGITAL
                </span>
              </div>

              <h3
                className="text-xl sm:text-2xl lg:text-[1.7rem] font-bold text-white mb-3 tracking-tight leading-snug"
                style={{ fontFamily: "var(--font-heading)" }}
              >
                Tu página web rápida + tus enlaces propios
              </h3>
              <p className="text-sm sm:text-base text-[#A1A1AA] leading-relaxed mb-6">
                Una vidriera digital pensada para celulares que abre al instante, incluso con poca señal, y lleva directo a que te escriban.
              </p>

              {/* Puntos clave */}
              <ul className="space-y-3 mb-8">
                {pilar1Points.map((point, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm text-zinc-300">
                    <Check size={16} className="text-[#38BDF8] shrink-0 mt-0.5" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Mini-interfaz visual viva 01 */}
            <WebPhoneMockup />
          </motion.div>

          {/* Línea guía vertical luminosa en Mobile (Conecta Pilar 01 -> Pilar 02) */}
          <div className="lg:hidden flex flex-col items-center py-1">
            <div className="w-2 h-2 rounded-full border border-[#38BDF8] bg-[#0A5A8C]" />
            <div className="relative w-[2px] h-10 bg-[#2A2A2A] overflow-hidden">
              <motion.div
                animate={isSectionInView ? { y: ["-100%", "200%"] } : { y: "-100%" }}
                transition={{
                  duration: 2,
                  repeat: isSectionInView ? Infinity : 0,
                  ease: "linear",
                }}
                className="absolute top-0 left-0 right-0 h-6 bg-gradient-to-b from-transparent via-[#38BDF8] to-transparent shadow-[0_0_8px_#38BDF8]"
              />
            </div>
            <div className="w-2 h-2 rounded-full border border-[#38BDF8] bg-[#0A5A8C]" />
          </div>

          {/* Pilar 02 */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="rounded-2xl border border-[#2A2A2A] bg-[#121212] bg-[radial-gradient(circle_at_top_right,rgba(10,90,140,0.22),transparent_60%)] p-6 sm:p-8 lg:p-9 flex flex-col justify-between hover:border-[#38BDF8]/40 transition-colors duration-300 relative overflow-hidden"
          >
            <div>
              {/* Header badge */}
              <div className="flex items-center justify-between mb-6">
                <span className="font-mono text-xs font-bold text-[#38BDF8] bg-[#0A5A8C]/20 border border-[#38BDF8]/30 px-3 py-1 rounded-full">
                  PILAR 02
                </span>
                <span className="font-mono text-xs text-[#A1A1AA]/60 uppercase tracking-widest">
                  MOTOR DE DESCUBRIMIENTO
                </span>
              </div>

              <h3
                className="text-xl sm:text-2xl lg:text-[1.7rem] font-bold text-white mb-3 tracking-tight leading-snug"
                style={{ fontFamily: "var(--font-heading)" }}
              >
                Aparecé primero en Google, GPS y asistentes IA
              </h3>
              <p className="text-sm sm:text-base text-[#A1A1AA] leading-relaxed mb-6">
                Optimizamos y sincronizamos tu negocio para que cuando alguien busque lo que ofrecés cerca de su ubicación, seas la primera recomendación.
              </p>

              {/* Puntos clave */}
              <ul className="space-y-3 mb-8">
                {pilar2Points.map((point, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm text-zinc-300">
                    <Check size={16} className="text-[#38BDF8] shrink-0 mt-0.5" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Mini-interfaz visual viva 02 */}
            <ChannelsSyncList />
          </motion.div>
        </div>
      </div>
    </section>
  )
}