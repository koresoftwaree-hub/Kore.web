"use client"

import { Download, ArrowRight, CheckCircle2 } from "lucide-react"
import { motion } from "motion/react"
import { downloadVCard, KORE_CONTACT } from "@/lib/vcard"
import { Nfc3dPlaque } from "@/components/interactive/nfc-3d-plaque"

export function NFCShowcase() {
  return (
    <section className="py-24 px-6 lg:px-12 border-t border-[#2A2A2A] bg-[#0A0A0A] relative overflow-hidden">
      <div className="max-w-6xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="text-xs font-mono uppercase tracking-widest text-[#38BDF8] bg-[#0A5A8C]/15 border border-[#38BDF8]/30 px-3.5 py-1 rounded-full inline-block mb-4 shadow-[0_0_15px_rgba(10,90,140,0.25)]">
            Hardware & Mostrador
          </span>
          <h2
            className="text-2xl sm:text-4xl font-bold text-white tracking-tight mb-4"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            Placa Física Inteligente NFC en Mostrador
          </h2>
          <p className="text-sm sm:text-base text-[#A1A1AA]">
            Convertí cada cobro o atención en reseñas de 5 estrellas y contactos guardados en el celular del cliente.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* 3D Interactive Plaque Stage */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="flex justify-center"
          >
            <Nfc3dPlaque />
          </motion.div>

          {/* Explicación y prueba técnica */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-6"
          >
            <h3 className="text-xl sm:text-2xl font-bold text-white" style={{ fontFamily: "var(--font-heading)" }}>
              Sin descargas, sin tipeo: 3 segundos de interacción
            </h3>
            <p className="text-sm text-[#A1A1AA] leading-relaxed">
              El cliente apoya su smartphone en tu placa grabada en acrílico y se abre de inmediato tu ficha de Google Maps o tu tarjeta de contacto nativa.
            </p>

            <div className="space-y-3">
              {[
                { step: "1", title: "Acercamiento táctil o escaneo QR", desc: "Funciona con cualquier iPhone o Android moderno sin instalar nada." },
                { step: "2", title: "Apertura directa de la ficha", desc: "Evita que el cliente deba buscarte en el mapa o escriba mal el nombre." },
                { step: "3", title: "Reseña 5 estrellas y contacto guardado", desc: "Multiplica x5 la cantidad de opiniones recibidas por mes." }
              ].map((s) => (
                <div
                  key={s.step}
                  className="flex items-start gap-3.5 p-3.5 rounded-xl bg-[#121212]/80 border border-[#2A2A2A] hover:border-[#38BDF8]/40 transition-all duration-300"
                >
                  <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#0A5A8C]/30 to-[#1A1A1A] border border-[#38BDF8]/40 text-[#38BDF8] flex items-center justify-center text-xs font-mono font-bold shrink-0 shadow-[0_0_12px_rgba(10,90,140,0.2)]">
                    {s.step}
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-white">{s.title}</h4>
                    <p className="text-xs text-[#A1A1AA] mt-0.5">{s.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Test interactivo vCard con relieve luminoso */}
            <div className="pt-2">
              <div className="relative rounded-2xl p-[1px] bg-gradient-to-r from-[#0A5A8C]/50 via-[#38BDF8]/40 to-[#0A5A8C]/20 shadow-[0_0_25px_rgba(10,90,140,0.25)]">
                <div className="rounded-[calc(1rem-1px)] bg-[#121214] p-5">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-mono uppercase text-[#38BDF8] flex items-center gap-1.5">
                      <CheckCircle2 size={13} className="text-emerald-400" />
                      Prueba Técnica
                    </span>
                    <span className="text-[10px] font-mono text-[#A1A1AA]">vCard 3.0 RFC</span>
                  </div>
                  <h4 className="text-sm font-semibold text-white mb-1.5">Descargá la tarjeta de contacto en tu móvil</h4>
                  <p className="text-xs text-[#A1A1AA] mb-4">
                    Generada en tiempo real mediante el helper vCard de Kore para agenda nativa.
                  </p>
                  <motion.button
                    onClick={() => downloadVCard(KORE_CONTACT)}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="inline-flex items-center gap-2 bg-gradient-to-r from-[#0A5A8C] to-[#1E90FF] hover:from-[#0E6EA8] hover:to-[#38BDF8] text-white px-5 py-2.5 rounded-lg text-xs font-semibold transition-all shadow-[0_0_18px_rgba(10,90,140,0.35)] cursor-pointer"
                  >
                    <Download size={14} />
                    <span>Descargar Contacto Demo (.vcf)</span>
                    <ArrowRight size={14} />
                  </motion.button>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
