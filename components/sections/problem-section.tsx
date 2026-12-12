"use client"

import { Instagram, MapPinOff, UserX, TrendingDown, EyeOff, SearchX } from "lucide-react"
import { motion } from "motion/react"
import { SpotlightCard } from "@/components/interactive/spotlight-card"

const painPoints = [
  {
    icon: Instagram,
    badge: "Dolor 01",
    title: "Depender solo del algoritmo de Instagram",
    description:
      "Tus publicaciones solo llegan al 5% de tus seguidores a menos que pagues publicidad constante. Quien tiene hambre o necesita tu servicio urgente no entra a ver historias: busca en Google o en mapas.",
    impact: "Impacto: Tráfico volátil, costos crecientes de pauta y nula intención de compra inmediata.",
    indicator: {
      label: "Alcance orgánico",
      value: "5% seguidores",
      barWidth: "w-[12%]",
      sub: "Caída de visibilidad -85%",
      icon: TrendingDown,
    },
  },
  {
    icon: MapPinOff,
    badge: "Dolor 02",
    title: "Perfil de Google Maps abandonado o invisible",
    description:
      "Horarios desactualizados, fotos viejas tomadas por clientes al azar y un puñado de reseñas de hace dos años. El algoritmo de Google y Waze te entierra y posiciona arriba al negocio de la otra cuadra.",
    impact: "Impacto: Pérdida directa de peatones y conductores que pasan frente a tu puerta.",
    indicator: {
      label: "Posición mapas",
      value: "Pin apagado #18",
      barWidth: "w-[18%]",
      sub: "Sin sincronización de horarios",
      icon: EyeOff,
    },
  },
  {
    icon: UserX,
    badge: "Dolor 03",
    title: "Perder las búsquedas de 'cerca de mí' y motores IA",
    description:
      "Hoy los usuarios buscan 'café de especialidad cerca de mí' o le preguntan a ChatGPT / Perplexity dónde almorzar o atenderse. Si tu negocio no tiene datos estructurados y web rápida, para la IA no existís.",
    impact: "Impacto: Clientes con dinero en mano terminan comprándole a tu competencia directa.",
    indicator: {
      label: "Indexación IA",
      value: "0 datos estructurados",
      barWidth: "w-[5%]",
      sub: "Sin llms.txt ni Schema.org",
      icon: SearchX,
    },
  },
]

export function ProblemSection() {
  return (
    <section id="problema" className="py-24 px-6 lg:px-12 border-t border-[#2A2A2A] bg-[#0A0A0A] relative overflow-hidden">
      <div className="max-w-6xl mx-auto relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <span className="text-xs font-mono uppercase tracking-widest text-[#38BDF8] bg-[#0A5A8C]/15 border border-[#38BDF8]/30 px-3.5 py-1 rounded-full inline-block mb-4 shadow-[0_0_15px_rgba(10,90,140,0.25)]">
            El Problema
          </span>
          <h2
            className="text-2xl sm:text-4xl font-bold text-white tracking-tight mb-4"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            Por qué los negocios con buen producto siguen perdiendo clientes todos los días
          </h2>
          <p className="text-sm sm:text-base text-[#A1A1AA]">
            Tener calidad y local a la calle ya no alcanza si tu infraestructura digital invisible está desconectada.
          </p>
        </motion.div>

        {/* 3 Cards Grid with SpotlightCard and staggered entrance */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {painPoints.map((item, index) => {
            const Icon = item.icon
            const IndicatorIcon = item.indicator.icon
            return (
              <motion.div
                key={item.badge}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: index * 0.12, ease: [0.22, 1, 0.36, 1] }}
                className="h-full"
              >
                <SpotlightCard className="h-full" innerClassName="p-7 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between mb-6">
                      <div className="w-12 h-12 rounded-xl bg-[#1A1A1A] border border-[#2A2A2A] flex items-center justify-center text-[#38BDF8] group-hover:border-[#38BDF8]/50 shadow-[0_0_15px_rgba(10,90,140,0.15)] transition-colors">
                        <Icon size={22} />
                      </div>
                      <span className="text-xs font-mono text-[#A1A1AA] bg-white/5 border border-white/5 px-2.5 py-1 rounded-full">
                        {item.badge}
                      </span>
                    </div>

                    <h3
                      className="text-lg font-semibold text-white mb-3"
                      style={{ fontFamily: "var(--font-heading)" }}
                    >
                      {item.title}
                    </h3>
                    <p className="text-sm text-[#A1A1AA] leading-relaxed mb-6">
                      {item.description}
                    </p>

                    {/* Visual Warning / Leak Indicator */}
                    <div className="mb-6 p-3 rounded-xl bg-[#0E0E0E] border border-red-500/20">
                      <div className="flex items-center justify-between text-[11px] font-mono mb-1.5">
                        <span className="text-zinc-400 flex items-center gap-1">
                          <IndicatorIcon size={12} className="text-red-400" />
                          {item.indicator.label}
                        </span>
                        <span className="text-red-400 font-semibold">{item.indicator.value}</span>
                      </div>
                      <div className="w-full h-1.5 rounded-full bg-zinc-800 overflow-hidden">
                        <div className={`h-full ${item.indicator.barWidth} bg-gradient-to-r from-red-500 to-amber-500 rounded-full`} />
                      </div>
                      <div className="mt-1.5 text-[10px] font-mono text-zinc-400 text-right">
                        {item.indicator.sub}
                      </div>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-[#2A2A2A] text-xs font-medium text-red-400/90 flex items-start gap-1.5">
                    <span className="shrink-0 font-bold">⚠</span>
                    <span>{item.impact}</span>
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
