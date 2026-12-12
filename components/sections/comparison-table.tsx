"use client"

import { Check, X, Sparkles } from "lucide-react"
import { motion } from "motion/react"

const rows = [
  {
    feature: "Velocidad de carga de la web",
    traditional: "Lenta (Wordpress / Wix > 3.5s)",
    kore: "Ultrarrápida (Next.js Estático < 0.8s)",
  },
  {
    feature: "Posicionamiento Google Maps & Waze",
    traditional: "Abandonado o no verificado",
    kore: "Auditado, verificado y optimizado",
  },
  {
    feature: "Preparado para IA y ChatGPT (GEO)",
    traditional: "Inexistente (la IA no encuentra datos)",
    kore: "Estructurado con llms.txt y JSON-LD",
  },
  {
    feature: "Captación de reseñas en mostrador",
    traditional: "Pedir por favor o enlace manual",
    kore: "Placa física inteligente NFC + QR",
  },
  {
    feature: "Hub de enlaces en biografía",
    traditional: "Linktree con logo ajeno y costo",
    kore: "Subpágina /links con tu propio dominio",
  },
  {
    feature: "Guardado directo en agenda (.vcf)",
    traditional: "El cliente debe agendar número a mano",
    kore: "1 Clic para guardar WhatsApp y dirección",
  },
  {
    feature: "Dependencia de publicidad mensual",
    traditional: "Total (si no pagás pauta no vendés)",
    kore: "Mínima (tráfico orgánico local continuo)",
  },
]

export function ComparisonTable() {
  return (
    <section id="comparativa" className="py-24 px-6 lg:px-12 border-t border-[#2A2A2A] bg-[#0A0A0A] relative overflow-hidden">
      <div className="max-w-5xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <span className="text-xs font-mono uppercase tracking-widest text-[#38BDF8] bg-[#0A5A8C]/15 border border-[#38BDF8]/30 px-3.5 py-1 rounded-full inline-block mb-4 shadow-[0_0_15px_rgba(10,90,140,0.25)]">
            Comparativa Directa
          </span>
          <h2
            className="text-2xl sm:text-4xl font-bold text-white tracking-tight mb-4"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            Presencia Básica vs. Sistema Completo Kore
          </h2>
          <p className="text-sm sm:text-base text-[#A1A1AA]">
            Compará el costo de oportunidad entre depender solo de redes y contar con una infraestructura local sólida.
          </p>
        </motion.div>

        {/* Tabla Responsiva con Borde Iluminado y Revelado Secuencial */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="overflow-x-auto rounded-2xl border border-[#2A2A2A] bg-[#121212]/90 backdrop-blur-md shadow-[0_20px_50px_rgba(0,0,0,0.7)]"
        >
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="border-b border-[#2A2A2A] bg-[#161616]">
                <th className="py-4.5 px-6 font-semibold text-white w-1/3">Capacidad / Elemento</th>
                <th className="py-4.5 px-6 font-semibold text-[#A1A1AA] w-1/3">Solo Redes / Tradicional</th>
                <th className="py-4.5 px-6 font-bold text-white bg-[#0A5A8C]/20 border-x-2 border-t-2 border-[#38BDF8]/50 w-1/3 relative shadow-[0_0_20px_rgba(10,90,140,0.3)]">
                  <div className="flex items-center gap-1.5">
                    <span className="text-[#38BDF8]">kore.</span>
                    <span>Sistema Completo</span>
                    <Sparkles size={14} className="text-[#38BDF8] ml-auto animate-pulse" />
                  </div>
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#2A2A2A]">
              {rows.map((row, i) => (
                <motion.tr
                  key={i}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.35, delay: i * 0.06 }}
                  className="hover:bg-white/[0.025] transition-colors"
                >
                  <td className="py-4 px-6 font-medium text-white">{row.feature}</td>
                  <td className="py-4 px-6 text-[#A1A1AA]">
                    <div className="flex items-center gap-2">
                      <X size={15} className="text-red-400 shrink-0" />
                      <span>{row.traditional}</span>
                    </div>
                  </td>
                  <td className="py-4 px-6 text-white font-medium bg-[#0A5A8C]/15 border-x-2 border-[#38BDF8]/30">
                    <div className="flex items-center gap-2">
                      <Check size={16} className="text-[#38BDF8] shrink-0" />
                      <span className="font-semibold">{row.kore}</span>
                    </div>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </motion.div>
      </div>
    </section>
  )
}
