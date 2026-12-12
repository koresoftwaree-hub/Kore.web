"use client"

import {
  Globe,
  Navigation,
  Radio,
  Sparkles,
  Check,
  Zap,
  Cpu,
  Star,
  Contact,
  Share2,
} from "lucide-react"
import { motion } from "motion/react"
import { SpotlightCard } from "@/components/interactive/spotlight-card"

const pillars = [
  {
    number: "01",
    title: "Web Ultrarrápida + Dominio Propio + /links",
    subtitle: "Tu casa propia en internet, sin intermediarios ni comisiones",
    icon: Globe,
    features: [
      "Arquitectura estática Next.js que carga en menos de 0.8s en cualquier celular.",
      "Dominio propio (.com / .com.ar) para transmitir máxima autoridad de marca.",
      "Hub de enlaces /links soberano: reemplaza a Linktree con tu propia estética y cero costos mensuales.",
      "Diseño responsive optimizado para conversión directa a WhatsApp.",
    ],
  },
  {
    number: "02",
    title: "Posicionamiento en Mapas, GPS e Inteligencia Artificial",
    subtitle: "Aparecé primero cuando alguien busca tu servicio cerca",
    icon: Navigation,
    features: [
      "Optimización de ficha en Google Business Profile para búsquedas 'cerca de mí'.",
      "Alta y sincronización en Apple Maps, Waze y sistemas de GPS integrados en automóviles.",
      "GEO (Generative Engine Optimization): Datos estructurados (llms.txt + JSON-LD) para que ChatGPT, Perplexity y Gemini te recomienden.",
      "Categorización estratégica y palabras clave locales para superar a la competencia de la zona.",
    ],
  },
  {
    number: "03",
    title: "Placa Física Inteligente NFC/QR en Mostrador",
    subtitle: "Multiplicá tus reseñas 5 estrellas con un solo toque",
    icon: Radio,
    features: [
      "Placa de acrílico premium grabada en láser para colocar en tu mostrador o recepción.",
      "Tecnología Dual: Chip NFC de respuesta táctil inmediata + QR de respaldo de alto contraste.",
      "Flujo sin fricción: el cliente apoya su smartphone y se le abre directamente el formulario de 5 estrellas de Google.",
      "Acelerador de reputación comprobado: más reseñas verificadas = mejor ranking en Google Maps.",
    ],
  },
  {
    number: "04",
    title: "Ventajas Extra & Ecosistema Local",
    subtitle: "Herramientas de retención que ningún servicio tradicional ofrece",
    icon: Sparkles,
    features: [
      "Botón de agenda .vcf: El cliente guarda tu WhatsApp, dirección y teléfono en sus contactos con un clic.",
      "Estudio de competencia barrial: análisis de qué hace tu entorno y dónde ganar cuota de mercado.",
      "Red de comercios del barrio: alianzas cruzadas de derivación de clientes.",
      "Métricas claras y transparentes sin jerga técnica incomprensible.",
    ],
  },
]

export function SystemPillars() {
  return (
    <section id="sistema" className="py-24 px-6 lg:px-12 border-t border-[#2A2A2A] bg-[#0A0A0A] relative overflow-hidden">
      <div className="max-w-6xl mx-auto relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="text-xs font-mono uppercase tracking-widest text-[#38BDF8] bg-[#0A5A8C]/15 border border-[#38BDF8]/30 px-3.5 py-1 rounded-full inline-block mb-4 shadow-[0_0_15px_rgba(10,90,140,0.25)]">
            El Sistema Kore
          </span>
          <h2
            className="text-2xl sm:text-4xl font-bold text-white tracking-tight mb-4"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            Los 4 Pilares Conectados para Dominar tu Zona
          </h2>
          <p className="text-sm sm:text-base text-[#A1A1AA]">
            No son piezas aisladas: es un engranaje continuo donde tu presencia digital, física y los algoritmos trabajan juntos para captar clientes de cercanía.
          </p>
        </motion.div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
          {pillars.map((pillar, index) => {
            const Icon = pillar.icon
            return (
              <motion.div
                key={pillar.number}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
                className="h-full"
              >
                <SpotlightCard className="h-full" innerClassName="p-8 flex flex-col justify-between">
                  <div>
                    {/* Header: Icon + Number */}
                    <div className="flex items-center justify-between mb-6">
                      <div className="w-12 h-12 rounded-xl bg-[#1A1A1A] border border-[#2A2A2A] flex items-center justify-center text-[#38BDF8] shadow-[0_0_16px_rgba(10,90,140,0.2)]">
                        <Icon size={24} />
                      </div>
                      <span className="text-xl font-mono font-bold text-[#A1A1AA]/30 group-hover:text-[#38BDF8] transition-colors">
                        {pillar.number}
                      </span>
                    </div>

                    <h3
                      className="text-xl font-semibold text-white mb-2"
                      style={{ fontFamily: "var(--font-heading)" }}
                    >
                      {pillar.title}
                    </h3>
                    <p className="text-sm text-[#38BDF8] font-medium mb-6">
                      {pillar.subtitle}
                    </p>

                    {/* Features list */}
                    <ul className="space-y-3 mb-6">
                      {pillar.features.map((feature, i) => (
                        <li key={i} className="flex items-start gap-3 text-sm text-[#A1A1AA]">
                          <Check size={16} className="text-[#38BDF8] shrink-0 mt-0.5" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>

                    {/* Micro-interface interactiva por pilar */}
                    <div className="mb-6 p-3.5 rounded-xl bg-[#0C0C0E] border border-white/5">
                      {pillar.number === "01" && (
                        <div className="flex items-center justify-between text-xs font-mono">
                          <span className="flex items-center gap-2 text-[#A1A1AA]">
                            <Zap size={14} className="text-emerald-400" />
                            Velocidad de carga
                          </span>
                          <span className="bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 px-2 py-0.5 rounded font-bold">
                            &lt; 0.8s (Next.js)
                          </span>
                        </div>
                      )}
                      {pillar.number === "02" && (
                        <div className="flex items-center justify-between text-xs font-mono">
                          <span className="flex items-center gap-2 text-[#A1A1AA]">
                            <Cpu size={14} className="text-[#38BDF8]" />
                            Red Sincronizada
                          </span>
                          <span className="text-[#38BDF8] font-medium">Maps + Waze + GEO IA</span>
                        </div>
                      )}
                      {pillar.number === "03" && (
                        <div className="flex items-center justify-between text-xs font-mono">
                          <div className="flex items-center gap-1 text-amber-400">
                            {[...Array(5)].map((_, i) => (
                              <Star key={i} size={12} fill="currentColor" />
                            ))}
                          </div>
                          <span className="text-xs text-white font-medium">1 Toque NFC sin fricción</span>
                        </div>
                      )}
                      {pillar.number === "04" && (
                        <div className="flex items-center justify-between text-xs font-mono">
                          <span className="flex items-center gap-2 text-[#A1A1AA]">
                            <Contact size={14} className="text-[#38BDF8]" />
                            Agenda Nativa
                          </span>
                          <span className="text-emerald-400 font-medium">.vcf 1 Clic Directo</span>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Visual Footer */}
                  <div className="pt-4 border-t border-[#2A2A2A] flex items-center justify-between text-xs text-[#A1A1AA] font-mono">
                    <span>Pilar conectado al ecosistema</span>
                    <span className="text-[#38BDF8]">kore.core.{pillar.number}</span>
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
