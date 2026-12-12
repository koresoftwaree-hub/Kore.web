"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { KoreLogo } from "./kore-logo"
import { Menu, X } from "lucide-react"
import { WhatsAppIcon } from "@/components/icons/whatsapp-icon"
import { motion, AnimatePresence } from "motion/react"

const navLinks = [
  { name: "Problema", href: "#problema" },
  { name: "Sistema", href: "#sistema" },
  { name: "Comparativa", href: "#comparativa" },
  { name: "Casos", href: "#casos" },
  { name: "FAQ", href: "#faq" },
  { name: "Links", href: "/links" },
]

const WHATSAPP_URL =
  "https://wa.me/5492216714779?text=Hola%2C%20quiero%20informaci%C3%B3n%20sobre%20el%20Sistema%20Kore"

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    handleScroll()
    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 ${
        isScrolled
          ? "bg-[#0A0A0A]/85 backdrop-blur-xl supports-[backdrop-filter]:bg-[#0A0A0A]/75"
          : "bg-transparent backdrop-blur-none"
      }`}
    >
      {/* Luminous hairline bottom border: visible only when scrolled */}
      <div
        className={`absolute inset-x-0 bottom-0 h-[1px] bg-gradient-to-r from-transparent via-[#38BDF8]/30 to-transparent pointer-events-none transition-opacity duration-300 ${
          isScrolled ? "opacity-100" : "opacity-0"
        }`}
      />
      <div
        className={`absolute inset-x-0 bottom-0 h-[1px] bg-[#2A2A2A]/40 pointer-events-none transition-opacity duration-300 ${
          isScrolled ? "opacity-100" : "opacity-0"
        }`}
      />

      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="flex items-center justify-between h-16">
          <Link
            href="/"
            className="transition-transform duration-200 hover:scale-[1.02] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8] rounded-sm"
          >
            <KoreLogo size="sm" variant={isScrolled ? "full" : "compact"} />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => {
              const isInternalPage = link.href.startsWith("/")
              return isInternalPage ? (
                <Link
                  key={link.name}
                  href={link.href}
                  className="relative text-[#A1A1AA] hover:text-white text-sm font-medium transition-colors duration-200 group py-1"
                >
                  {link.name}
                  <span className="absolute -bottom-1 left-0 h-px w-0 bg-gradient-to-r from-[#38BDF8] to-[#0A5A8C] transition-all duration-300 group-hover:w-full" />
                </Link>
              ) : (
                <a
                  key={link.name}
                  href={link.href}
                  className="relative text-[#A1A1AA] hover:text-white text-sm font-medium transition-colors duration-200 group py-1"
                >
                  {link.name}
                  <span className="absolute -bottom-1 left-0 h-px w-0 bg-gradient-to-r from-[#38BDF8] to-[#0A5A8C] transition-all duration-300 group-hover:w-full" />
                </a>
              )
            })}
          </div>

          {/* Desktop CTA to WhatsApp */}
          <div className="hidden lg:flex items-center gap-4">
            <motion.a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              transition={{ type: "spring", stiffness: 400, damping: 25 }}
              className="relative group inline-flex items-center gap-2 bg-gradient-to-r from-[#0A5A8C] to-[#0E6EA8] hover:from-[#0E6EA8] hover:to-[#1E90FF] text-white px-4 py-2 text-sm font-medium rounded-lg transition-all duration-300 shadow-[0_0_20px_rgba(10,90,140,0.35)] hover:shadow-[0_0_26px_rgba(56,189,248,0.45)] border border-[#38BDF8]/25"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#10B981] opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#10B981]" />
              </span>
              <WhatsAppIcon size={16} className="transition-transform group-hover:scale-105" />
              <span>WhatsApp</span>
            </motion.a>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden text-white p-2 rounded-md transition-colors hover:bg-white/5"
            aria-label="Alternar menú de navegación"
          >
            {isOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="lg:hidden bg-[#0A0A0A]/95 backdrop-blur-xl border-t border-[#2A2A2A] overflow-hidden"
          >
            <div className="px-6 py-5 space-y-3">
              {navLinks.map((link) => {
                const isInternalPage = link.href.startsWith("/")
                return isInternalPage ? (
                  <Link
                    key={link.name}
                    href={link.href}
                    className="block text-[#A1A1AA] hover:text-white text-sm py-2 transition-colors"
                    onClick={() => setIsOpen(false)}
                  >
                    {link.name}
                  </Link>
                ) : (
                  <a
                    key={link.name}
                    href={link.href}
                    className="block text-[#A1A1AA] hover:text-white text-sm py-2 transition-colors"
                    onClick={() => setIsOpen(false)}
                  >
                    {link.name}
                  </a>
                )
              })}
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setIsOpen(false)}
                className="flex items-center justify-center gap-2 bg-[#0A5A8C] text-white px-5 py-3 text-sm font-medium text-center mt-4 rounded-md transition-all hover:bg-[#0A5A8C]/90 shadow-[0_0_20px_rgba(10,90,140,0.35)]"
              >
                <WhatsAppIcon size={16} />
                <span>Contactar por WhatsApp</span>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  )
}

