"use client"

import Link from "next/link"
import { KoreLogo } from "./kore-logo"
import { Mail, Instagram } from "lucide-react"
import { WhatsAppIcon } from "@/components/icons/whatsapp-icon"

const footerSections = [
  { name: "El Problema", href: "#problema" },
  { name: "Los 4 Pilares", href: "#sistema" },
  { name: "Comparativa", href: "#comparativa" },
  { name: "Casos Reales", href: "#casos" },
  { name: "FAQ", href: "#faq" },
  { name: "Links / Bio", href: "/links" },
]

export function Footer() {
  return (
    <footer className="py-14 px-6 lg:px-12 border-t border-[#2A2A2A] bg-[#0A0A0A] relative z-10">
      <div className="max-w-7xl mx-auto flex flex-col gap-10">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8 pb-8 border-b border-[#2A2A2A]/50">
          <div>
            <div className="mb-2">
              <KoreLogo size="md" />
            </div>
            <p className="text-sm text-[#A1A1AA] max-w-sm">
              Sistema de Captación Local y Visibilidad Digital para comercios y profesionales.
            </p>
          </div>

          {/* Quick nav links */}
          <nav className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-[#A1A1AA]">
            {footerSections.map((item) => {
              const isInternal = item.href.startsWith("/")
              return isInternal ? (
                <Link
                  key={item.name}
                  href={item.href}
                  className="hover:text-white transition-colors"
                >
                  {item.name}
                </Link>
              ) : (
                <a
                  key={item.name}
                  href={item.href}
                  className="hover:text-white transition-colors"
                >
                  {item.name}
                </a>
              )
            })}
          </nav>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#A1A1AA]">
          <div>
            © 2026 kore. Todos los derechos reservados.
          </div>

          <div className="flex items-center gap-6">
            <a
              href="https://wa.me/5492216714779?text=Hola%2C%20quiero%20hacer%20una%20consulta%20sobre%20Kore"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-[#38BDF8] transition-colors"
            >
              <WhatsAppIcon size={14} />
              <span>WhatsApp</span>
            </a>
            <a
              href="https://www.instagram.com/digital.kore?igsh=MTNvdzE0aWdvMHVrNQ=="
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-[#38BDF8] transition-colors"
            >
              <Instagram size={14} />
              <span>Instagram</span>
            </a>
            <a
              href="mailto:kore.softwaree@gmail.com"
              className="inline-flex items-center gap-1.5 hover:text-[#38BDF8] transition-colors"
            >
              <Mail size={14} />
              <span>kore.softwaree@gmail.com</span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}

