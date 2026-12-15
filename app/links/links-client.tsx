"use client"

import Link from "next/link"
import { KoreLogo } from "@/components/kore-logo"
import { Globe, ArrowUpRight } from "lucide-react"
import { FaWhatsapp, FaInstagram } from "react-icons/fa"
import { motion } from "motion/react"

const EASE = [0.22, 1, 0.36, 1] as const

const WHATSAPP_LINKS =
  "https://wa.me/5492216714779?text=Hola%2C%20vengo%20desde%20los%20enlaces%20de%20Kore%20y%20quiero%20m%C3%A1s%20informaci%C3%B3n"

const INSTAGRAM_URL =
  "https://www.instagram.com/digital.kore?igsh=MTNvdzE0aWdvMHVrNQ=="

export function LinksClient() {
  return (
    <div className="min-h-[100dvh] bg-[#0A0A0A] text-white flex flex-col justify-between px-6 py-12 relative overflow-hidden">
      {/* Resplandor radial ambiental sutil sin desenfoque pesado */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-80 bg-[radial-gradient(ellipse_at_top,rgba(14,107,165,0.24),transparent_70%)] pointer-events-none"
      />

      {/* Contenedor principal centrado */}
      <main className="w-full max-w-md mx-auto my-auto flex flex-col items-center relative z-10">
        {/* Logo libre sin caja */}
        <motion.div
          initial={{ opacity: 0, y: 14, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.5, ease: EASE }}
          className="mb-5"
        >
          <KoreLogo size="lg" />
        </motion.div>

        {/* Título y bajada */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.08, ease: EASE }}
          className="text-center mb-9"
        >
          <h1
            className="text-2xl sm:text-[1.75rem] font-bold tracking-tight text-white leading-snug mb-2.5"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            Tu negocio, primero en tu ciudad.
          </h1>
          <p className="text-sm sm:text-base text-[#A1A1AA] max-w-xs mx-auto leading-relaxed">
            Web rápida, Google Maps y reseñas conectados directo a tu WhatsApp.
          </p>
        </motion.div>

        {/* Enlaces principales */}
        <div className="w-full space-y-3.5">
          {/* 1. WhatsApp */}
          <motion.a
            href={WHATSAPP_LINKS}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.16, ease: EASE }}
            whileHover={{ scale: 1.015 }}
            whileTap={{ scale: 0.985 }}
            className="w-full p-4 rounded-2xl bg-gradient-to-r from-[#0A5A8C] via-[#0E6EA8] to-[#1E90FF] hover:from-[#0E6EA8] hover:to-[#38BDF8] text-white flex items-center justify-between transition-colors duration-300 border border-[#38BDF8]/40 shadow-[0_0_26px_rgba(10,90,140,0.42)] group"
          >
            <div className="flex items-center gap-3.5">
              <div className="w-10 h-10 rounded-xl bg-white/15 flex items-center justify-center shrink-0">
                <FaWhatsapp className="w-5 h-5 text-white" />
              </div>
              <div className="text-left">
                <div className="font-semibold text-sm sm:text-[15px] text-white">
                  Hablar por WhatsApp
                </div>
                <div className="text-xs text-white/85">
                  Atención directa y consulta sin vueltas
                </div>
              </div>
            </div>
            <ArrowUpRight
              size={18}
              className="text-white/80 group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform shrink-0"
            />
          </motion.a>

          {/* 2. Sitio Web Oficial */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.24, ease: EASE }}
            whileHover={{ scale: 1.015 }}
            whileTap={{ scale: 0.985 }}
          >
            <Link
              href="/"
              className="w-full p-4 rounded-2xl bg-[#121214] hover:bg-[#17171A] text-white flex items-center justify-between transition-colors duration-300 border border-[#2A2A2A] hover:border-[#38BDF8]/40 group"
            >
              <div className="flex items-center gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-[#1A1A1E] border border-white/5 flex items-center justify-center shrink-0">
                  <Globe className="w-5 h-5 text-[#38BDF8]" />
                </div>
                <div className="text-left">
                  <div className="font-semibold text-sm sm:text-[15px] text-white">
                    Sitio Web Oficial
                  </div>
                  <div className="text-xs text-[#A1A1AA]">
                    Conocé el sistema completo y casos reales
                  </div>
                </div>
              </div>
              <ArrowUpRight
                size={18}
                className="text-[#6B7280] group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform shrink-0"
              />
            </Link>
          </motion.div>

          {/* 3. Instagram */}
          <motion.a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.32, ease: EASE }}
            whileHover={{ scale: 1.015 }}
            whileTap={{ scale: 0.985 }}
            className="w-full p-4 rounded-2xl bg-[#121214] hover:bg-[#17171A] text-white flex items-center justify-between transition-colors duration-300 border border-[#2A2A2A] hover:border-[#38BDF8]/40 group"
          >
            <div className="flex items-center gap-3.5">
              <div className="w-10 h-10 rounded-xl bg-[#1A1A1E] border border-white/5 flex items-center justify-center shrink-0">
                <FaInstagram className="w-5 h-5 text-[#A1A1AA] group-hover:text-white transition-colors" />
              </div>
              <div className="text-left">
                <div className="font-semibold text-sm sm:text-[15px] text-white">
                  Instagram @digital.kore
                </div>
                <div className="text-xs text-[#A1A1AA]">
                  Trabajos recientes y contenido
                </div>
              </div>
            </div>
            <ArrowUpRight
              size={18}
              className="text-[#6B7280] group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform shrink-0"
            />
          </motion.a>
        </div>
      </main>

      {/* Pie minimalista */}
      <motion.footer
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.42 }}
        className="w-full max-w-md mx-auto text-center pt-10 text-xs text-[#6B7280] relative z-10"
      >
        <p>© 2026 kore. Todos los derechos reservados.</p>
      </motion.footer>
    </div>
  )
}