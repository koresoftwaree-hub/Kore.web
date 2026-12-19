"use client"

import { motion } from "motion/react"
import {
  ArrowUpRight,
  Clock,
  Globe,
  MapPin,
  QrCode,
  Search,
  Star,
} from "lucide-react"
import { FaWhatsapp } from "react-icons/fa"

interface AppliedItem {
  id: string
  title: string
  detail: string
  icon: "globe" | "maps" | "qr" | "whatsapp" | "search"
}

const CASE_STUDY = {
  id: "01",
  brandMain: "D'Arcangelo",
  brandSub: "Automotores",
  category: "Concesionaria Multimarca",
  zone: "Olmos, La Plata",
  address: "Av. 44 y 189",
  hours: "Lun a Vie · 08:30 a 17:00",
  domain: "darcangeloautomotores.com.ar",
  websiteUrl: "https://darcangeloautomotores.com.ar",
  // Reemplazá este link por el enlace corto exacto de la ficha en Google si lo tenés (ej. https://maps.app.goo.gl/...)
  googleProfileUrl:
    "https://www.google.com/maps/search/?api=1&query=D%27Arcangelo+Automotores+Av+44+y+189+Lisandro+Olmos+La+Plata",
  mapsRating: "5.0",
  summary:
    "Unificación completa de su presencia digital para venta, permuta y consignación: web rápida con catálogo móvil, ficha de Google Maps optimizada y contacto directo a WhatsApp.",
}

const APPLIED_ITEMS: AppliedItem[] = [
  {
    id: "web",
    title: "Web propia y página /links",
    detail: "Catálogo pensado para celular y accesos listos para redes.",
    icon: "globe",
  },
  {
    id: "maps",
    title: "Google Maps optimizado",
    detail: "Ficha configurada en Av. 44 y 189 con fotos, horarios y rutas.",
    icon: "maps",
  },
  {
    id: "nfc",
    title: "Placa NFC + QR en salón",
    detail: "Soporte físico en el local para sumar reseñas reales en segundos.",
    icon: "qr",
  },
  {
    id: "whatsapp",
    title: "Consultas directas a WhatsApp",
    detail: "Botones ubicados en cada sección para pasar de visita a charla.",
    icon: "whatsapp",
  },
  {
    id: "seo",
    title: "Google y agentes IA",
    detail: "Estructura técnica y datos locales para destacar en búsquedas orgánicas.",
    icon: "search",
  },
]

function AppliedIcon({ type }: { type: AppliedItem["icon"] }) {
  switch (type) {
    case "globe":
      return <Globe size={15} />
    case "maps":
      return <MapPin size={15} />
    case "qr":
      return <QrCode size={15} />
    case "whatsapp":
      return <FaWhatsapp className="w-[15px] h-[15px]" />
    case "search":
      return <Search size={15} />
  }
}

export function CasesSection() {
  return (
    <section
      id="casos"
      className="scroll-mt-20 py-20 sm:py-24 px-5 sm:px-6 lg:px-12 border-y border-[#2A2A2A] bg-[#0D0D0F] relative overflow-hidden"
    >
      <div className="max-w-6xl mx-auto relative z-10">
        {/* Encabezado de la sección (identidad kore.) */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="text-center max-w-2xl mx-auto mb-12 lg:mb-14"
        >
          <span className="text-xs font-mono uppercase tracking-widest text-[#38BDF8] bg-[#0A5A8C]/15 border border-[#38BDF8]/30 px-3.5 py-1 rounded-full inline-block mb-4">
            Caso Real
          </span>
          <h2
            className="text-2xl sm:text-4xl font-bold text-white tracking-tight mb-3"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            Así se ve un proyecto activo
          </h2>
          <p className="text-sm sm:text-base text-[#A1A1AA]">
            Cada negocio mantiene su propia estética: este es un ejemplo real con la identidad visual de uno de nuestros clientes.
          </p>
        </motion.div>

        {/* Bloque destacado con la identidad de D'Arcangelo (#FACC15 / blanco / negro) */}
        <motion.article
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="rounded-2xl border border-[#FACC15]/30 bg-[#08080A] overflow-hidden shadow-[0_24px_60px_rgba(0,0,0,0.55)]"
        >
          {/* Filete superior de color de marca */}
          <div className="h-1 w-full bg-[#FACC15]" aria-hidden="true" />

          {/* Barra superior que marca que es un ejemplo con la paleta del cliente */}
          <div className="px-5 sm:px-8 py-3 border-b border-white/[0.08] bg-[#0C0C0E] flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
            <div className="flex items-center gap-2.5 min-w-0">
              <span className="w-2 h-2 rounded-sm bg-[#FACC15] shrink-0" />
              <span className="font-mono text-[11px] uppercase tracking-widest text-[#FACC15] font-semibold">
                Ejemplo real · Caso {CASE_STUDY.id}
              </span>
            </div>

            <div className="flex items-center gap-2.5 shrink-0">
              <span className="font-mono text-[11px] text-[#A1A1AA]">
                Identidad del cliente
              </span>
              <div className="flex items-center gap-1" aria-hidden="true">
                <span className="w-2.5 h-2.5 rounded-full bg-[#FACC15]" />
                <span className="w-2.5 h-2.5 rounded-full bg-white" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#08080A] border border-white/25" />
              </div>
            </div>
          </div>

          {/* Contenido en 2 columnas asimétricas */}
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Columna izquierda: Presentación de la marca y acciones */}
            <div className="lg:col-span-7 relative p-6 sm:p-9 lg:p-11 flex flex-col justify-between bg-[linear-gradient(to_right,rgba(255,255,255,0.025)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.025)_1px,transparent_1px)] bg-[size:32px_32px]">
              {/* Número sutil de fondo como marca editorial */}
              <span
                aria-hidden="true"
                className="pointer-events-none select-none font-mono font-bold text-[120px] sm:text-[170px] leading-none text-[#FACC15]/[0.05] absolute -top-4 right-4 sm:right-6"
              >
                {CASE_STUDY.id}
              </span>

              <div className="relative z-10">
                {/* Rubro y zona */}
                <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 mb-5 font-mono text-xs text-[#A1A1AA]">
                  <span className="text-zinc-200">{CASE_STUDY.category}</span>
                  <span className="text-white/20">•</span>
                  <span>{CASE_STUDY.zone}</span>
                </div>

                {/* Lockup tipográfico con los colores de D'Arcangelo */}
                <div className="flex items-stretch gap-4">
                  <div className="w-1 rounded-full bg-[#FACC15] shrink-0" />
                  <h3
                    className="tracking-tight leading-[1.05]"
                    style={{ fontFamily: "var(--font-heading)" }}
                  >
                    <span className="block text-3xl sm:text-4xl lg:text-[42px] font-bold text-white">
                      {CASE_STUDY.brandMain}
                    </span>
                    <span className="block mt-1 font-mono text-xs sm:text-sm uppercase tracking-[0.26em] text-[#FACC15] font-semibold">
                      {CASE_STUDY.brandSub}
                    </span>
                  </h3>
                </div>

                {/* Resumen */}
                <p className="mt-6 text-sm sm:text-[15px] text-zinc-300 leading-relaxed max-w-xl">
                  {CASE_STUDY.summary}
                </p>

                {/* Datos clave en fila limpia */}
                <div className="mt-7 pt-5 border-t border-white/[0.08] grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-3">
                  <div className="min-w-0">
                    <p className="font-mono text-[10px] uppercase tracking-widest text-[#A1A1AA] mb-1">
                      Google Maps
                    </p>
                    <p className="flex items-center gap-1.5 text-sm text-white font-medium">
                      <Star
                        size={13}
                        className="fill-[#FACC15] text-[#FACC15] shrink-0"
                      />
                      <span>{CASE_STUDY.mapsRating}</span>
                      <span className="text-white/25">·</span>
                      <span className="text-zinc-300 font-normal truncate">
                        {CASE_STUDY.address}
                      </span>
                    </p>
                  </div>

                  <div className="min-w-0">
                    <p className="font-mono text-[10px] uppercase tracking-widest text-[#A1A1AA] mb-1">
                      Horario
                    </p>
                    <p className="flex items-center gap-1.5 text-sm text-zinc-200">
                      <Clock size={13} className="text-[#FACC15] shrink-0" />
                      <span className="truncate">{CASE_STUDY.hours}</span>
                    </p>
                  </div>

                  <div className="min-w-0">
                    <p className="font-mono text-[10px] uppercase tracking-widest text-[#A1A1AA] mb-1">
                      Dominio
                    </p>
                    <p className="flex items-center gap-1.5 text-sm text-zinc-200 min-w-0">
                      <Globe size={13} className="text-[#FACC15] shrink-0" />
                      <span className="font-mono text-xs truncate">
                        {CASE_STUDY.domain}
                      </span>
                    </p>
                  </div>
                </div>
              </div>

              {/* Dos botones de demostración */}
              <div className="relative z-10 mt-8 flex flex-col sm:flex-row gap-3">
                <a
                  href={CASE_STUDY.websiteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 min-h-[46px] px-5 py-3 rounded-xl bg-[#FACC15] hover:bg-[#EAB308] text-[#0A0A0A] text-sm font-bold transition-colors"
                >
                  <Globe size={16} />
                  <span>Visitar sitio web</span>
                  <ArrowUpRight size={16} />
                </a>

                <a
                  href={CASE_STUDY.googleProfileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 min-h-[46px] px-5 py-3 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/15 hover:border-[#FACC15]/50 text-white text-sm font-semibold transition-colors"
                >
                  <MapPin size={16} className="text-[#FACC15]" />
                  <span>Ver perfil en Google</span>
                  <ArrowUpRight size={15} className="text-[#A1A1AA]" />
                </a>
              </div>
            </div>

            {/* Columna derecha: Lista ordenada de lo que se aplicó */}
            <div className="lg:col-span-5 bg-[#0D0D10] border-t lg:border-t-0 lg:border-l border-white/[0.08] p-6 sm:p-8 lg:p-9 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-2 pb-4 border-b border-white/[0.08]">
                  <p className="font-mono text-[11px] uppercase tracking-widest text-zinc-200 font-semibold">
                    Qué se aplicó
                  </p>
                  <span className="font-mono text-[11px] text-[#FACC15]">
                    {APPLIED_ITEMS.length} áreas
                  </span>
                </div>

                <ul className="divide-y divide-white/[0.07]">
                  {APPLIED_ITEMS.map((item) => (
                    <li
                      key={item.id}
                      className="py-3.5 last:pb-1 flex items-start gap-3.5"
                    >
                      <span className="mt-0.5 w-8 h-8 rounded-lg bg-[#FACC15]/[0.08] border border-[#FACC15]/20 flex items-center justify-center text-[#FACC15] shrink-0">
                        <AppliedIcon type={item.icon} />
                      </span>
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-white leading-snug">
                          {item.title}
                        </p>
                        <p className="text-xs text-[#A1A1AA] mt-0.5 leading-relaxed">
                          {item.detail}
                        </p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 pt-4 border-t border-white/[0.08] flex items-center justify-between gap-3">
                <p className="text-[11px] font-mono text-[#A1A1AA] leading-relaxed">
                  Sistema <span className="text-white font-semibold">kore.</span>{" "}
                  adaptado a la estética y necesidad de cada negocio.
                </p>
              </div>
            </div>
          </div>
        </motion.article>
      </div>
    </section>
  )
}