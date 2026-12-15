"use client"

import Link from "next/link"
import { KoreLogo } from "./kore-logo"
import { Mail } from "lucide-react"
import { FaWhatsapp, FaInstagram } from "react-icons/fa"

const footerSections = [
  { name: "Problema", href: "#problema" },
  { name: "Sistema", href: "#sistema" },
  { name: "Placa NFC", href: "#placa-nfc" },
  { name: "Casos", href: "#casos" },
  { name: "FAQ", href: "#faq" },
  { name: "Links", href: "/links" },
]

const WHATSAPP_FOOTER =
  "https://wa.me/5492216714779?text=Hola%2C%20quiero%20hacer%20una%20consulta%20sobre%20Kore"

const INSTAGRAM_URL =
  "https://www.instagram.com/digital.kore?igsh=MTNvdzE0aWdvMHVrNQ=="

export function Footer() {
  return (
    <footer className="py-14 px-6 lg:px-12 border-t border-[#2A2A2A] bg-[#0A0A0A] relative z-10">
      <div className="max-w-7xl mx-auto flex flex-col gap-8">
        {/* Fila superior: Marca + Navegación */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8 pb-8 border-b border-[#2A2A2A]">
          <div>
            <Link
              href="/"
              className="inline-block mb-3 transition-transform duration-200 hover:scale-[1.02] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8] rounded-sm"
            >
              <KoreLogo size="md" />
            </Link>
            <p className="text-sm text-[#A1A1AA] max-w-sm leading-relaxed">
              Sistema de visibilidad local para que tu negocio sea la primera opción en tu ciudad.
            </p>
          </div>

          <nav
            aria-label="Navegación del pie de página"
            className="flex flex-wrap gap-x-7 gap-y-3 text-sm font-medium text-[#A1A1AA]"
          >
            {footerSections.map((item) => {
              const isInternal = item.href.startsWith("/")
              return isInternal ? (
                <Link
                  key={item.name}
                  href={item.href}
                  className="hover:text-white transition-colors duration-200"
                >
                  {item.name}
                </Link>
              ) : (
                <a
                  key={item.name}
                  href={item.href}
                  className="hover:text-white transition-colors duration-200"
                >
                  {item.name}
                </a>
              )
            })}
          </nav>
        </div>

        {/* Fila inferior: Copyright + Contacto directo */}
        <div className="flex flex-col-reverse sm:flex-row items-center justify-between gap-5 text-xs sm:text-sm text-[#A1A1AA]">
          <p className="text-center sm:text-left">
            © 2026 kore. Todos los derechos reservados.
          </p>

          <div className="flex flex-wrap items-center justify-center sm:justify-end gap-x-6 gap-y-3">
            <a
              href={WHATSAPP_FOOTER}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 hover:text-[#38BDF8] transition-colors duration-200"
            >
              <FaWhatsapp className="w-4 h-4 shrink-0" />
              <span>WhatsApp</span>
            </a>

            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 hover:text-[#38BDF8] transition-colors duration-200"
            >
              <FaInstagram className="w-4 h-4 shrink-0" />
              <span>Instagram</span>
            </a>

            <a
              href="mailto:kore.softwaree@gmail.com"
              className="inline-flex items-center gap-2 hover:text-[#38BDF8] transition-colors duration-200"
            >
              <Mail className="w-4 h-4 shrink-0" />
              <span>kore.softwaree@gmail.com</span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}