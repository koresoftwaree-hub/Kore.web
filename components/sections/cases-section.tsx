"use client"

import { useState } from "react"
import { TrendingUp, MapPin, Store, Stethoscope, Utensils, CheckCircle2, ArrowRight } from "lucide-react"
import { motion, AnimatePresence } from "motion/react"
import { SpotlightCard } from "@/components/interactive/spotlight-card"

const cases = [
  {
    rubro: "Café de Especialidad & Brunch",
    local: "La Plata, Buenos Aires",
    icon: Utensils,
    puntoDePartida:
      "Dependencia de publicaciones en Instagram. Solo 14 reseñas en Google Maps, horarios sin sincronizar y peatones que no encontraban el local al buscar 'café cerca'.",
    sistemaImplementado:
      "Web estática con menú visual de carga ultra-rápida, sincronización en Google Maps + Waze, y 2 placas físicas NFC en la barra de cobro.",
    impactoMedible:
      "+190 reseñas 5 estrellas en 75 días, Top 3 en búsquedas barriales 'cafetería' y 38% más de consultas directas de nuevos clientes.",
    badgeMetric: "+190 Reseñas 5★ • Top 3",
  },
  {
    rubro: "Centro Odontológico & Estética",
    local: "City Bell, Buenos Aires",
    icon: Stethoscope,
    puntoDePartida:
      "Web lenta en WordPress que tardaba 5 segundos en cargar. Cero presencia en Waze y pacientes que olvidaban agendar los números de WhatsApp para turnos.",
    sistemaImplementado:
      "Migración a web ultra-optimizada con dominio propio, tarjeta de contacto .vcf en el botón principal y placa NFC en la recepción médica.",
    impactoMedible:
      "Reducción del rebote web del 65% al 12%, más de 300 contactos guardados directamente en celulares de pacientes y 4.9 estrellas promedio.",
    badgeMetric: "-53% Rebote • 4.9★",
  },
  {
    rubro: "Estudio Notarial & Servicios Contables",
    local: "Centro Urbano",
    icon: Store,
    puntoDePartida:
      "Presencia digital nula. Clientes derivados solo por boca a boca y búsquedas de Google derivadas a estudios de la competencia.",
    sistemaImplementado:
      "Infraestructura completa: Web sobria corporativa, /links para LinkedIn e Instagram, alta en Apple Maps / Google y datos optimizados para IA (GEO).",
    impactoMedible:
      "Aparición en respuestas de ChatGPT y Gemini ante consultas de 'escribanía en el centro', captación de 15 clientes corporativos nuevos en 3 meses.",
    badgeMetric: "Indexado IA • +15 Clientes",
  },
]

export function CasesSection() {
  const [selectedCase, setSelectedCase] = useState<number | null>(null)

  return (
    <section id="casos" className="py-24 px-6 lg:px-12 border-t border-[#2A2A2A] bg-[#0A0A0A] relative overflow-hidden">
      <div className="max-w-6xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <span className="text-xs font-mono uppercase tracking-widest text-[#38BDF8] bg-[#0A5A8C]/15 border border-[#38BDF8]/30 px-3.5 py-1 rounded-full inline-block mb-4 shadow-[0_0_15px_rgba(10,90,140,0.25)]">
            Metodología & Casos Reales
          </span>
          <h2
            className="text-2xl sm:text-4xl font-bold text-white tracking-tight mb-4"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            Punto de Partida → Implementación → Impacto
          </h2>
          <p className="text-sm sm:text-base text-[#A1A1AA]">
            Resultados tangibles aplicados en diferentes tipos de negocios locales.
          </p>
        </motion.div>

        {/* 3 High-Contrast Spotlight Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {cases.map((c, i) => {
            const Icon = c.icon
            const isHovered = selectedCase === i

            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] }}
                onMouseEnter={() => setSelectedCase(i)}
                onMouseLeave={() => setSelectedCase(null)}
                className="h-full"
              >
                <SpotlightCard
                  className="h-full"
                  innerClassName="p-7 flex flex-col justify-between"
                  borderColor="rgba(56, 189, 248, 0.45)"
                  spotlightColor="rgba(16, 185, 129, 0.08)"
                >
                  <div>
                    {/* Top row: Icon, Local & Metric Badge */}
                    <div className="flex items-center justify-between mb-4">
                      <div className="w-10 h-10 rounded-xl bg-[#1A1A1A] border border-[#2A2A2A] flex items-center justify-center text-[#38BDF8] shadow-[0_0_14px_rgba(10,90,140,0.25)]">
                        <Icon size={20} />
                      </div>
                      <span className="flex items-center gap-1 text-[11px] font-mono text-[#A1A1AA] bg-white/5 border border-white/5 px-2.5 py-1 rounded-full">
                        <MapPin size={12} className="text-[#38BDF8]" />
                        {c.local}
                      </span>
                    </div>

                    {/* Metric Highlight Badge */}
                    <div className="mb-4 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-emerald-500/10 border border-emerald-500/30 text-[11px] font-mono font-semibold text-emerald-400">
                      <TrendingUp size={12} />
                      {c.badgeMetric}
                    </div>

                    <h3
                      className="text-lg font-bold text-white mb-6"
                      style={{ fontFamily: "var(--font-heading)" }}
                    >
                      {c.rubro}
                    </h3>

                    <div className="space-y-4 mb-6">
                      <div className="p-3 rounded-xl bg-[#141414]/60 border border-red-500/15">
                        <div className="text-[11px] font-mono uppercase tracking-wider text-red-400 mb-1 flex items-center gap-1">
                          <span className="w-1.5 h-1.5 rounded-full bg-red-400" />
                          Punto de Partida
                        </div>
                        <p className="text-xs text-[#A1A1AA] leading-relaxed">
                          {c.puntoDePartida}
                        </p>
                      </div>

                      <div className="p-3 rounded-xl bg-[#0A5A8C]/10 border border-[#38BDF8]/25">
                        <div className="text-[11px] font-mono uppercase tracking-wider text-[#38BDF8] mb-1 flex items-center gap-1">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#38BDF8]" />
                          Sistema Implementado
                        </div>
                        <p className="text-xs text-white/95 leading-relaxed">
                          {c.sistemaImplementado}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Impacto Medible Banner with Emerald Relief */}
                  <div className="pt-4 border-t border-[#2A2A2A] bg-gradient-to-r from-emerald-500/10 via-[#0A5A8C]/15 to-transparent -mx-7 -mb-7 p-5 rounded-b-2xl border-t-[#38BDF8]/20">
                    <div className="flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-emerald-400 mb-1.5">
                      <TrendingUp size={14} className="text-emerald-400" />
                      <span className="font-bold">Impacto Medible</span>
                    </div>
                    <p className="text-xs font-medium text-white leading-relaxed">
                      {c.impactoMedible}
                    </p>
                  </div>
                </SpotlightCard>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
