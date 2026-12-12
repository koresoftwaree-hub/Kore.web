"use client"

import Link from "next/link"
import { KoreLogo } from "@/components/kore-logo"
import { Download, Globe, Instagram, ArrowLeft } from "lucide-react"
import { WhatsAppIcon } from "@/components/icons/whatsapp-icon"
import { downloadVCard, KORE_CONTACT } from "@/lib/vcard"

export function LinksClient() {
  return (
    <div className="min-h-screen bg-[#0A0A0A] text-white flex flex-col justify-between p-6 sm:p-8 relative">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-lg h-72 bg-[#0A5A8C]/15 blur-3xl pointer-events-none rounded-full" />

      {/* Top back */}
      <div className="w-full max-w-md mx-auto flex items-center justify-between mb-6 z-10">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm text-[#A1A1AA] hover:text-white transition-colors"
        >
          <ArrowLeft size={16} />
          Volver a la web
        </Link>
        <span className="text-xs uppercase tracking-wider text-[#A1A1AA] font-mono border border-[#2A2A2A] px-2 py-0.5 rounded">
          /links
        </span>
      </div>

      {/* Container */}
      <div className="w-full max-w-md mx-auto flex-1 flex flex-col items-center z-10">
        <div className="text-center mb-8 flex flex-col items-center">
          <div className="p-4 rounded-2xl bg-[#121212] border border-[#38BDF8]/20 mb-4 shadow-[0_0_25px_rgba(10,90,140,0.3)]">
            <KoreLogo size="md" />
          </div>
          <h1
            className="text-xl sm:text-2xl font-bold tracking-tight text-white mb-2"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            kore. Captación Local
          </h1>
          <p className="text-sm text-[#A1A1AA] max-w-xs leading-relaxed">
            Sistema de captación local, posicionamiento omnicanal y visibilidad digital para comercios.
          </p>
        </div>

        {/* Links */}
        <div className="w-full space-y-3">
          <a
            href="https://wa.me/5492216714779?text=Hola%2C%20vengo%20desde%20los%20enlaces%20de%20Kore%20y%20quiero%20m%C3%A1s%20informaci%C3%B3n"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full p-4 rounded-xl bg-gradient-to-r from-[#0A5A8C] to-[#1E90FF] hover:from-[#0E6EA8] hover:to-[#38BDF8] text-white flex items-center justify-between transition-all border border-[#38BDF8]/30 shadow-[0_0_24px_rgba(10,90,140,0.4)] hover:scale-[1.01]"
          >
            <div className="flex items-center gap-3.5">
              <div className="p-2 bg-white/10 rounded-lg">
                <WhatsAppIcon size={20} className="text-white" />
              </div>
              <div className="text-left">
                <div className="font-medium text-sm text-white">Hablar por WhatsApp</div>
                <div className="text-xs text-white/90">Atención directa</div>
              </div>
            </div>
            <span className="text-xs font-semibold bg-white/20 px-2.5 py-1 rounded-full">Directo</span>
          </a>

          <button
            onClick={() => downloadVCard(KORE_CONTACT)}
            className="w-full p-4 rounded-xl bg-[#121212] hover:bg-[#1A1A1A] text-white flex items-center justify-between transition-all border border-[#2A2A2A] hover:border-[#38BDF8]/40 hover:scale-[1.01] group text-left cursor-pointer"
          >
            <div className="flex items-center gap-3.5">
              <div className="p-2 bg-[#1A1A1A] group-hover:bg-[#0A5A8C]/20 rounded-lg transition-colors">
                <Download size={20} className="text-[#38BDF8] group-hover:text-white transition-colors" />
              </div>
              <div>
                <div className="font-medium text-sm text-white">Guardar Contacto en el Móvil</div>
                <div className="text-xs text-[#A1A1AA]">Descargar tarjeta de contacto (.vcf)</div>
              </div>
            </div>
            <span className="text-xs font-mono text-[#A1A1AA] group-hover:text-white transition-colors">.vcf</span>
          </button>

          <Link
            href="/"
            className="w-full p-4 rounded-xl bg-[#121212] hover:bg-[#1A1A1A] text-white flex items-center justify-between transition-all border border-[#2A2A2A] hover:border-[#38BDF8]/40 hover:scale-[1.01] group"
          >
            <div className="flex items-center gap-3.5">
              <div className="p-2 bg-[#1A1A1A] rounded-lg">
                <Globe size={20} className="text-[#A1A1AA] group-hover:text-white transition-colors" />
              </div>
              <div>
                <div className="font-medium text-sm text-white">Sitio Web Oficial</div>
                <div className="text-xs text-[#A1A1AA]">Conocé el sistema completo y casos</div>
              </div>
            </div>
          </Link>

          <a
            href="https://www.instagram.com/digital.kore?igsh=MTNvdzE0aWdvMHVrNQ=="
            target="_blank"
            rel="noopener noreferrer"
            className="w-full p-4 rounded-xl bg-[#121212] hover:bg-[#1A1A1A] text-white flex items-center justify-between transition-all border border-[#2A2A2A] hover:border-[#38BDF8]/40 hover:scale-[1.01] group"
          >
            <div className="flex items-center gap-3.5">
              <div className="p-2 bg-[#1A1A1A] rounded-lg">
                <Instagram size={20} className="text-[#6B7280] group-hover:text-white transition-colors" />
              </div>
              <div>
                <div className="font-medium text-sm text-white">Instagram @digital.kore</div>
                <div className="text-xs text-[#6B7280]">Comunidad y contenido</div>
              </div>
            </div>
          </a>
        </div>
      </div>

      <footer className="w-full max-w-md mx-auto text-center pt-8 pb-4 text-xs text-[#6B7280] z-10">
        <p>© 2026 kore. — Infraestructura digital propia.</p>
      </footer>
    </div>
  )
}
