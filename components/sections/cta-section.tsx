"use client"

import { Download, ArrowRight, ShieldCheck } from "lucide-react"
import { WhatsAppIcon } from "@/components/icons/whatsapp-icon"
import { motion } from "motion/react"
import { KoreLogo } from "@/components/kore-logo"
import { downloadVCard, KORE_CONTACT } from "@/lib/vcard"

const WHATSAPP_CTA =
  "https://wa.me/5492216714779?text=Hola%2C%20quiero%20implementar%20el%20Sistema%20Kore%20en%20mi%20negocio"

export function CTASection() {
  const handleDownload = () => {
    downloadVCard(KORE_CONTACT)
  }

  return (
    <section id="contacto" className="py-24 px-6 lg:px-12 border-t border-[#2A2A2A] bg-[#0A0A0A] relative overflow-hidden">
      {/* Dynamic Aurora Cone & Ambient Radial Glow */}
      <div className="absolute left-1/2 top-0 -translate-x-1/2 w-[48rem] h-[28rem] bg-[radial-gradient(ellipse_at_top,_rgba(56,189,248,0.22),_rgba(10,90,140,0.18),_transparent_70%)] blur-3xl pointer-events-none" />

      {/* Hero Showcase Container with Luminous Top Edge */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="max-w-4xl mx-auto rounded-3xl border border-white/10 bg-gradient-to-b from-[#141416]/95 via-[#101012]/90 to-[#0A0A0A] backdrop-blur-2xl p-8 sm:p-14 text-center relative z-10 shadow-[0_25px_80px_rgba(0,0,0,0.9),0_0_50px_rgba(10,90,140,0.25)] overflow-hidden"
      >
        {/* Luminous Top Edge Border Beam */}
        <div className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-[#38BDF8] to-transparent shadow-[0_0_20px_rgba(56,189,248,0.8)]" />

        <div className="inline-block mb-6">
          <KoreLogo size="lg" />
        </div>

        <h2
          className="text-3xl sm:text-5xl font-bold text-white tracking-tight leading-tight mb-6"
          style={{ fontFamily: "var(--font-heading)" }}
        >
          Hacé que tu negocio sea la primera opción de tu zona.{" "}
          <span className="bg-gradient-to-r from-[#38BDF8] via-[#1E90FF] to-[#0A5A8C] bg-clip-text text-transparent">
            Empecemos hoy.
          </span>
        </h2>

        <p className="text-base sm:text-lg text-[#A1A1AA] max-w-2xl mx-auto mb-10 leading-relaxed">
          Sin contratos atados ni mensualidades sorpresa. Auditoría de presencia local, web estática, sincronización en mapas y placa física NFC lista para usar.
        </p>

        {/* Action Buttons with Directional Glow */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center max-w-md mx-auto mb-10">
          <motion.a
            href={WHATSAPP_CTA}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            className="w-full sm:w-auto relative group overflow-hidden inline-flex items-center justify-center gap-2.5 bg-gradient-to-r from-[#0A5A8C] via-[#0E6EA8] to-[#1E90FF] hover:from-[#0E6EA8] hover:to-[#38BDF8] text-white px-8 py-4 text-sm font-semibold rounded-xl transition-all duration-300 shadow-[0_0_32px_rgba(10,90,140,0.5)] border border-[#38BDF8]/40"
          >
            <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full duration-1000 bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform" />
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#10B981] opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#10B981]" />
            </span>
            <WhatsAppIcon size={18} />
            <span className="relative z-10">Hablar por WhatsApp</span>
            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform relative z-10" />
          </motion.a>

          <motion.button
            onClick={handleDownload}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 border border-[#2A2A2A] hover:border-[#38BDF8]/40 bg-[#121212]/90 hover:bg-[#1A1A1A] text-white px-6 py-4 text-sm font-medium rounded-xl transition-all duration-300 cursor-pointer shadow-lg"
          >
            <Download size={16} className="text-[#38BDF8]" />
            <span>Guardar Contacto (.vcf)</span>
          </motion.button>
        </div>

        {/* Micro-guarantee */}
        <div className="flex items-center justify-center gap-2 text-xs text-[#A1A1AA]">
          <ShieldCheck size={16} className="text-[#38BDF8]" />
          <span>Atención personalizada directa sin chatbots ni intermediarios.</span>
        </div>
      </motion.div>
    </section>
  )
}
