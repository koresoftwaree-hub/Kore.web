"use client"

import React, { useRef, useState, useCallback } from "react"
import { motion, useMotionValue, useSpring, useTransform, AnimatePresence } from "motion/react"
import { Radio, Smartphone, Star, CheckCircle, Sparkles, RotateCcw } from "lucide-react"

export function Nfc3dPlaque() {
  const containerRef = useRef<HTMLDivElement>(null)
  const [isSimulating, setIsSimulating] = useState(false)
  const [hasRated, setHasRated] = useState(false)

  const x = useMotionValue(0)
  const y = useMotionValue(0)

  const springConfig = { stiffness: 280, damping: 26 }
  const springX = useSpring(x, springConfig)
  const springY = useSpring(y, springConfig)

  const rotateX = useTransform(springY, [-0.5, 0.5], ["12deg", "-12deg"])
  const rotateY = useTransform(springX, [-0.5, 0.5], ["-14deg", "14deg"])
  const shineX = useTransform(springX, [-0.5, 0.5], ["15%", "85%"])
  const shineY = useTransform(springY, [-0.5, 0.5], ["15%", "85%"])

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return
    const rect = containerRef.current.getBoundingClientRect()
    x.set((e.clientX - rect.left) / rect.width - 0.5)
    y.set((e.clientY - rect.top) / rect.height - 0.5)
  }, [x, y])

  const handleMouseLeave = useCallback(() => {
    x.set(0)
    y.set(0)
  }, [x, y])

  return (
    <div className="w-full flex flex-col items-center">
      <div
        ref={containerRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="relative w-full max-w-[340px] h-[390px] flex items-center justify-center [perspective:1000px]"
      >
        <div className="absolute inset-8 bg-[#0A5A8C]/25 rounded-full blur-3xl pointer-events-none" />

        {/* 3D Acrylic Plaque */}
        <motion.div
          style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
          className="relative w-64 h-[350px] rounded-3xl bg-gradient-to-b from-[#1C1C1E] via-[#121214] to-[#0A0A0C] border border-white/20 shadow-[0_30px_70px_-15px_rgba(0,0,0,0.95),0_0_30px_rgba(10,90,140,0.35)] p-6 flex flex-col justify-between items-center text-center cursor-pointer select-none transition-shadow hover:shadow-[0_35px_80px_-15px_rgba(10,90,140,0.5)]"
          onClick={() => { setIsSimulating(true); setHasRated(false); }}
        >
          <div className="flex items-center justify-between w-full pt-1">
            <span className="text-xs font-mono tracking-widest text-[#A1A1AA]/70">NFC / TOUCH</span>
            <div className="font-[var(--font-heading)] font-bold text-base text-white flex items-center">
              <span>kore</span>
              <span className="text-[#38BDF8]">.</span>
            </div>
          </div>

          <div className="relative my-auto flex flex-col items-center">
            <div className="relative w-20 h-20 flex items-center justify-center">
              <span className="absolute inset-0 rounded-full border border-[#38BDF8]/40 animate-ping" style={{ animationDuration: "2.8s" }} />
              <span className="absolute inset-2 rounded-full border border-[#0A5A8C]/50" />
              <div className="w-14 h-14 rounded-full bg-gradient-to-b from-[#0A5A8C]/40 to-[#0A5A8C]/15 border border-[#38BDF8]/60 flex items-center justify-center text-[#38BDF8] shadow-[0_0_20px_rgba(56,189,248,0.4)]">
                <Radio size={24} className="animate-pulse" />
              </div>
            </div>

            <div className="mt-4 space-y-1">
              <div className="flex justify-center gap-1.5 text-amber-400">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={15} fill="currentColor" className="drop-shadow-[0_0_6px_rgba(251,191,36,0.5)]" />
                ))}
              </div>
              <div className="text-sm font-bold text-white tracking-wide pt-1">Tu Negocio Aquí</div>
              <p className="text-[11px] text-[#A1A1AA]">Acercá tu celular para calificar</p>
            </div>
          </div>

          <div className="w-full pt-3 border-t border-white/10 flex items-center justify-between text-[11px] font-mono text-[#A1A1AA]">
            <span className="text-[#38BDF8] flex items-center gap-1">
              <Smartphone size={13} />
              Dual NFC + QR
            </span>
            <span className="text-[10px] bg-white/5 px-2 py-0.5 rounded border border-white/10">Google 5★</span>
          </div>
        </motion.div>

        {/* Simulated Phone Popup when triggered */}
        <AnimatePresence>
          {isSimulating && (
            <motion.div
              initial={{ opacity: 0, y: 35, scale: 0.92 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 25, scale: 0.92 }}
              transition={{ type: "spring", stiffness: 320, damping: 25 }}
              className="absolute inset-x-2 -bottom-4 z-30 rounded-2xl bg-[#0A0A0A] border-2 border-[#38BDF8] shadow-[0_20px_50px_rgba(0,0,0,0.9),0_0_30px_rgba(56,189,248,0.35)] p-4 text-left"
            >
              <div className="flex items-center justify-between pb-2 border-b border-[#2A2A2A] mb-3">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                  <span className="text-xs font-mono font-medium text-white">Google Reviews (Nativo)</span>
                </div>
                <button
                  type="button"
                  onClick={() => setIsSimulating(false)}
                  className="text-xs text-[#A1A1AA] hover:text-white flex items-center gap-1 cursor-pointer"
                >
                  <RotateCcw size={12} />
                  Cerrar
                </button>
              </div>

              {!hasRated ? (
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-7 h-7 rounded-full bg-[#1A1A1A] border border-white/10 flex items-center justify-center text-xs font-bold text-white">
                      G
                    </div>
                    <div>
                      <div className="text-xs font-semibold text-white">Tu Negocio Local</div>
                      <div className="text-[10px] text-[#A1A1AA]">Calificar como cliente verificado</div>
                    </div>
                  </div>

                  <div className="flex justify-center gap-2 py-2.5 bg-[#121212] rounded-xl border border-[#2A2A2A] my-2">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        size={20}
                        fill="currentColor"
                        className="text-amber-400 animate-bounce"
                        style={{ animationDelay: `${i * 90}ms` }}
                      />
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={() => setHasRated(true)}
                    className="w-full mt-2 bg-gradient-to-r from-[#0A5A8C] to-[#1E90FF] hover:from-[#1E90FF] hover:to-[#38BDF8] text-white py-2 rounded-lg text-xs font-medium transition-all shadow-[0_0_15px_rgba(56,189,248,0.3)] flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <Sparkles size={13} />
                    <span>Publicar 5 estrellas (1 toque)</span>
                  </button>
                </div>
              ) : (
                <div className="text-center py-2">
                  <div className="w-9 h-9 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 flex items-center justify-center mx-auto mb-2">
                    <CheckCircle size={20} />
                  </div>
                  <h4 className="text-xs font-bold text-white">¡Reseña registrada con éxito!</h4>
                  <p className="text-[11px] text-[#A1A1AA] mt-1">
                    Ficha de Google Maps impulsada al instante con 5 estrellas verificadas.
                  </p>
                  <button
                    type="button"
                    onClick={() => { setHasRated(false); setIsSimulating(false); }}
                    className="mt-3 text-[11px] font-mono text-[#38BDF8] underline cursor-pointer"
                  >
                    Volver a probar
                  </button>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
      <motion.button
        type="button"
        onClick={() => { setIsSimulating(true); setHasRated(false); }}
        whileHover={{ scale: 1.04 }}
        whileTap={{ scale: 0.96 }}
        className="mt-4 inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#141414] hover:bg-[#1A1A1A] border border-[#38BDF8]/40 text-xs font-mono font-medium text-white shadow-[0_0_20px_rgba(10,90,140,0.25)] hover:shadow-[0_0_25px_rgba(56,189,248,0.4)] transition-all cursor-pointer"
      >
        <Smartphone size={15} className="text-[#38BDF8] animate-pulse" />
        <span>Simular toque con celular</span>
      </motion.button>
    </div>
  )
}
