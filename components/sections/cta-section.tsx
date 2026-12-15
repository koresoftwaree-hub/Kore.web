"use client"

import { ArrowRight, ShieldCheck } from "lucide-react"
import { FaWhatsapp } from "react-icons/fa"
import { motion } from "motion/react"
import { KoreLogo } from "@/components/kore-logo"

const WHATSAPP_CTA =
  "https://wa.me/5492216714779?text=Hola%2C%20quiero%20implementar%20el%20Sistema%20Kore%20en%20mi%20negocio"

export function CTASection() {
  return (
    <section
      id="contacto"
      className="py-16 lg:py-20 px-6 lg:px-12 border-t border-[#2A2A2A] bg-[#0A0A0A] relative overflow-hidden"
    >
      {/* Resplandor radial ambiental sin desenfoque pesado */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-72 bg-[radial-gradient(ellipse_at_top,rgba(14,107,165,0.22),transparent_70%)] pointer-events-none"
      />

      {/* Contenedor compacto y centrado */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="max-w-3xl mx-auto rounded-3xl border border-white/10 bg-[#111113] bg-[radial-gradient(ellipse_at_top,rgba(10,90,140,0.24),transparent_70%)] px-6 py-10 sm:px-12 sm:py-12 text-center relative z-10 shadow-[0_20px_60px_rgba(0,0,0,0.85)] overflow-hidden"
      >
        {/* Línea luminosa superior */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-[#38BDF8] to-transparent"
        />

        <div className="inline-block mb-4">
          <KoreLogo size="md" />
        </div>

        <h2
          className="text-2xl sm:text-4xl font-bold text-white tracking-tight leading-tight max-w-xl mx-auto mb-8"
          style={{ fontFamily: "var(--font-heading)" }}
        >
          Hacé que tu negocio sea la primera opción de tu zona.{" "}
          <span className="text-[#38BDF8]">Empecemos hoy.</span>
        </h2>

        {/* Botón único de WhatsApp */}
        <div className="flex justify-center mb-7">
          <motion.a
            href={WHATSAPP_CTA}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            className="w-full sm:w-auto relative group overflow-hidden inline-flex items-center justify-center gap-3 bg-gradient-to-r from-[#0A5A8C] via-[#0E6EA8] to-[#1E90FF] hover:from-[#0E6EA8] hover:to-[#38BDF8] text-white px-8 py-4 sm:px-9 text-base font-semibold rounded-xl transition-all duration-300 shadow-[0_0_28px_rgba(10,90,140,0.45)] border border-[#38BDF8]/40"
          >
            <FaWhatsapp className="w-6 h-6 shrink-0" />
            <span>Hablar por WhatsApp</span>
            <ArrowRight
              size={17}
              className="group-hover:translate-x-1 transition-transform shrink-0"
            />
          </motion.a>
        </div>

        {/* Sello de atención directa */}
        <div className="inline-flex items-center justify-center gap-2 text-xs sm:text-sm text-[#A1A1AA]">
          <ShieldCheck size={16} className="text-[#38BDF8] shrink-0" />
          <span>Atención personalizada directa sin chatbots ni intermediarios.</span>
        </div>
      </motion.div>
    </section>
  )
}