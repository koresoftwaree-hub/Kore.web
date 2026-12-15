"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { KoreLogo } from "./kore-logo"
import { FaWhatsapp } from "react-icons/fa"
import { motion } from "motion/react"

const navLinks = [
  { name: "Problema", href: "#problema" },
  { name: "Sistema", href: "#sistema" },
  { name: "Placa NFC", href: "#placa-nfc" },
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
    <>
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 ${
          isScrolled && !isOpen
            ? "bg-[#0A0A0A]/85 backdrop-blur-xl supports-[backdrop-filter]:bg-[#0A0A0A]/75"
            : "bg-transparent backdrop-blur-none"
        }`}
      >
        {/* Luminous hairline bottom border: visible only when scrolled */}
        <div
          className={`absolute inset-x-0 bottom-0 h-[1px] bg-gradient-to-r from-transparent via-[#38BDF8]/30 to-transparent pointer-events-none transition-opacity duration-300 ${
            isScrolled && !isOpen ? "opacity-100" : "opacity-0"
          }`}
        />
        <div
          className={`absolute inset-x-0 bottom-0 h-[1px] bg-[#2A2A2A]/40 pointer-events-none transition-opacity duration-300 ${
            isScrolled && !isOpen ? "opacity-100" : "opacity-0"
          }`}
        />

        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="flex items-center justify-between h-16 lg:h-[68px]">
            <Link
              href="/"
              onClick={() => setIsOpen(false)}
              className="transition-transform duration-200 hover:scale-[1.02] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8] rounded-sm relative z-[60]"
            >
              <span className="lg:hidden">
                <KoreLogo
                  size="sm"
                  variant={isOpen || isScrolled ? "full" : "compact"}
                  dotClassName={isOpen && isScrolled ? "text-white" : "text-[#38BDF8]"}
                />
              </span>
              <span className="hidden lg:inline-flex">
                <KoreLogo
                  size="md"
                  variant={isOpen || isScrolled ? "full" : "compact"}
                  dotClassName={isOpen && isScrolled ? "text-white" : "text-[#38BDF8]"}
                />
              </span>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-8">
              {navLinks.map((link) => {
                const isInternalPage = link.href.startsWith("/")
                return isInternalPage ? (
                  <Link
                    key={link.name}
                    href={link.href}
                    className="relative text-[#A1A1AA] hover:text-white text-[15px] font-medium transition-colors duration-200 group py-1"
                  >
                    {link.name}
                    <span className="absolute -bottom-1 left-0 h-px w-0 bg-gradient-to-r from-[#38BDF8] to-[#0A5A8C] transition-all duration-300 group-hover:w-full" />
                  </Link>
                ) : (
                  <a
                    key={link.name}
                    href={link.href}
                    className="relative text-[#A1A1AA] hover:text-white text-[15px] font-medium transition-colors duration-200 group py-1"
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
                className="relative group inline-flex items-center gap-2 bg-gradient-to-r from-[#0A5A8C] to-[#0E6EA8] hover:from-[#0E6EA8] hover:to-[#1E90FF] text-white px-5 py-2.5 text-[15px] font-semibold rounded-xl transition-all duration-300 shadow-[0_0_20px_rgba(10,90,140,0.35)] hover:shadow-[0_0_26px_rgba(56,189,248,0.45)] border border-[#38BDF8]/25"
              >
                <FaWhatsapp className="w-5 h-5 shrink-0 transition-transform group-hover:scale-105" />
                <span>WhatsApp</span>
              </motion.a>
            </div>

            {/* Mobile menu trigger */}
            <button
              type="button"
              onClick={() => setIsOpen(!isOpen)}
              className="w-10 h-10 flex flex-col items-center justify-center gap-[6px] relative z-[60] lg:hidden focus:outline-none"
              aria-label={isOpen ? "Cerrar menú de navegación" : "Abrir menú de navegación"}
              aria-expanded={isOpen}
            >
              <motion.span
                className="w-[22px] h-[1.5px] bg-white rounded-full origin-center"
                animate={
                  isOpen
                    ? { y: 3.75, rotate: 45 }
                    : { y: 0, rotate: 0 }
                }
                transition={{ type: "spring", stiffness: 380, damping: 26 }}
              />
              <motion.span
                className="w-[22px] h-[1.5px] bg-white rounded-full origin-center"
                animate={
                  isOpen
                    ? { y: -3.75, rotate: -45 }
                    : { y: 0, rotate: 0 }
                }
                transition={{ type: "spring", stiffness: 380, damping: 26 }}
              />
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Navigation: rendered outside motion.nav, always mounted, touch-locked */}
      <div
        className={`fixed inset-0 h-[100dvh] z-40 flex flex-col justify-between px-6 pt-24 pb-10 lg:hidden overscroll-none touch-none transition-opacity duration-200 ease-out ${
          isOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
        style={{
          backgroundColor: isScrolled ? "#0A5A8C" : "#0A0A0A",
        }}
        aria-hidden={!isOpen}
      >
        {/* Editorial centered link list */}
        <nav className="flex flex-col items-center justify-center gap-5 sm:gap-6 my-auto w-full">
          {navLinks.map((link, index) => {
            const isInternalPage = link.href.startsWith("/")
            return (
              <motion.div
                key={link.name}
                animate={{ opacity: isOpen ? 1 : 0, y: isOpen ? 0 : 22 }}
                transition={{
                  duration: 0.32,
                  delay: isOpen ? 0.08 + index * 0.05 : 0,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="w-full flex justify-center"
              >
                {isInternalPage ? (
                  <Link
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    className={`font-heading text-4xl sm:text-5xl font-bold tracking-tight text-center py-1 transition-colors ${
                      isScrolled
                        ? "text-white hover:text-white/80 active:text-white/80"
                        : "text-white hover:text-[#38BDF8] active:text-[#38BDF8]"
                    }`}
                  >
                    {link.name}
                  </Link>
                ) : (
                  <a
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    className={`font-heading text-4xl sm:text-5xl font-bold tracking-tight text-center py-1 transition-colors ${
                      isScrolled
                        ? "text-white hover:text-white/80 active:text-white/80"
                        : "text-white hover:text-[#38BDF8] active:text-[#38BDF8]"
                    }`}
                  >
                    {link.name}
                  </a>
                )}
              </motion.div>
            )
          })}
        </nav>

        {/* Bottom thumb zone CTA */}
        <div
          className={`pt-6 border-t w-full max-w-sm mx-auto transition-colors duration-200 ${
            isScrolled ? "border-white/15" : "border-[#2A2A2A]"
          }`}
        >
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setIsOpen(false)}
            className={`w-full py-4 rounded-xl font-semibold flex items-center justify-center gap-2.5 transition-colors duration-200 ${
              isScrolled
                ? "bg-[#0A0A0A] hover:bg-[#121212] text-white border border-white/20 shadow-[0_8px_30px_rgba(0,0,0,0.45)]"
                : "bg-[#0A5A8C] hover:bg-[#1E90FF] text-white border-t border-t-[#38BDF8]/40 shadow-[0_8px_30px_rgba(10,90,140,0.4)]"
            }`}
          >
            <FaWhatsapp className="w-5 h-5 shrink-0" />
            <span>WhatsApp</span>
          </a>
        </div>
      </div>
    </>
  )
}