"use client"

import { useRef, useState, type CSSProperties } from "react"
import { motion, useInView } from "motion/react"

const steps = [
  {
    step: "01",
    title: "Acercan el celular o escanean el QR",
    desc: "Funciona con cualquier iPhone o Android sin descargar aplicaciones.",
  },
  {
    step: "02",
    title: "Se abre directo tu perfil de Google",
    desc: "Sin que tengan que buscarte en el mapa ni escribir mal el nombre del local.",
  },
  {
    step: "03",
    title: "Dejan su reseña 5 estrellas en segundos",
    desc: "Multiplicás tus opiniones reales y subís posiciones frente a la competencia.",
  },
]

const plaqueMaskStyle: CSSProperties = {
  WebkitMaskImage: "url('/images/placa-nfc.webp')",
  maskImage: "url('/images/placa-nfc.webp')",
  WebkitMaskSize: "contain",
  maskSize: "contain",
  WebkitMaskRepeat: "no-repeat",
  maskRepeat: "no-repeat",
  WebkitMaskPosition: "center",
  maskPosition: "center",
}

const extrusionLayers = [
  { z: -2, className: "bg-gradient-to-br from-[#38BDF8]/45 via-white/30 to-[#0A5A8C]/45" },
  { z: -4, className: "bg-[#1B2636]" },
  { z: -6, className: "bg-[#131B27]" },
  { z: -8, className: "bg-[#0C121A]" },
  { z: -10, className: "bg-[#38BDF8]/25" },
]

export function NFCShowcase() {
  const stageRef = useRef<HTMLDivElement>(null)
  const isStageInView = useInView(stageRef, { amount: 0.15 })
  const [imgError, setImgError] = useState(false)

  return (
    <section
      id="placa-nfc"
      className="scroll-mt-20 py-24 px-6 lg:px-12 border-t border-[#2A2A2A] bg-[#0A0A0A] relative overflow-hidden"
    >
      <div className="max-w-6xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <span className="text-xs font-mono uppercase tracking-widest text-[#38BDF8] bg-[#0A5A8C]/15 border border-[#38BDF8]/30 px-3.5 py-1 rounded-full inline-block mb-4 shadow-[0_0_15px_rgba(10,90,140,0.25)]">
            En tu mostrador
          </span>
          <h2
            className="text-2xl sm:text-4xl font-bold text-white tracking-tight mb-3"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            Placa inteligente NFC + QR para reseñas
          </h2>
          <p className="text-sm sm:text-base text-[#A1A1AA]">
            Convertí cada cliente satisfecho en una reseña 5 estrellas antes de que salga por la puerta.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Escenario 3D autónomo */}
          <motion.div
            ref={stageRef}
            initial={{ opacity: 0, scale: 0.94 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 flex flex-col items-center justify-center py-4"
            style={{ perspective: 1200 }}
          >
            <div className="relative flex items-center justify-center w-full max-w-[330px] sm:max-w-[390px] lg:max-w-[420px]">
              <div
                aria-hidden="true"
                className="absolute inset-2 rounded-full bg-[radial-gradient(circle,rgba(14,107,165,0.35)_0%,transparent_70%)] pointer-events-none"
              />

              <motion.div
                animate={
                  isStageInView
                    ? {
                        rotateY: [-15, 15, -15],
                        rotateX: [6, -6, 6],
                        y: [-8, 8, -8],
                      }
                    : { rotateY: 0, rotateX: 0, y: 0 }
                }
                transition={{
                  duration: 6.5,
                  repeat: isStageInView ? Infinity : 0,
                  ease: "easeInOut",
                }}
                style={{
                  transformStyle: "preserve-3d",
                  willChange: isStageInView ? "transform" : "auto",
                }}
                className="relative w-full aspect-square flex items-center justify-center"
              >
                {!imgError ? (
                  <>
                    {extrusionLayers.map((layer) => (
                      <div
                        key={layer.z}
                        aria-hidden="true"
                        style={{
                          ...plaqueMaskStyle,
                          transform: `translateZ(${layer.z}px)`,
                        }}
                        className={`absolute inset-0 pointer-events-none ${layer.className}`}
                      />
                    ))}

                    <div
                      style={{ transform: "translateZ(1px)" }}
                      className="relative w-full h-full flex items-center justify-center"
                    >
                      <img
                        src="/images/placa-nfc.webp"
                        alt="Placa física NFC y QR para reseñas en Google"
                        loading="lazy"
                        decoding="async"
                        onError={() => setImgError(true)}
                        className="w-full h-full object-contain drop-shadow-[0_24px_34px_rgba(0,0,0,0.8)] select-none pointer-events-none"
                      />

                      <div
                        aria-hidden="true"
                        style={plaqueMaskStyle}
                        className="absolute inset-0 overflow-hidden pointer-events-none"
                      >
                        <motion.div
                          animate={isStageInView ? { x: ["-150%", "250%"] } : { x: "-150%" }}
                          transition={{
                            duration: 4.2,
                            repeat: isStageInView ? Infinity : 0,
                            repeatDelay: 2.2,
                            ease: "easeInOut",
                          }}
                          className="absolute inset-y-0 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/30 to-transparent"
                        />
                      </div>
                    </div>
                  </>
                ) : (
                  <div className="w-full h-full rounded-[2rem] border border-dashed border-[#38BDF8]/40 bg-[#121212] flex flex-col items-center justify-center p-6 text-center">
                    <span className="font-mono text-xs text-[#38BDF8] mb-2">
                      public/images/placa-nfc.webp
                    </span>
                    <p className="text-xs text-[#A1A1AA]">
                      Guardá acá la foto recortada de tu placa NFC para verla flotando en 3D.
                    </p>
                  </div>
                )}
              </motion.div>
            </div>

            <motion.div
              aria-hidden="true"
              animate={
                isStageInView
                  ? {
                      scaleX: [0.86, 1.05, 0.86],
                      opacity: [0.45, 0.78, 0.45],
                    }
                  : { scaleX: 0.95, opacity: 0.6 }
              }
              transition={{
                duration: 6.5,
                repeat: isStageInView ? Infinity : 0,
                ease: "easeInOut",
              }}
              className="w-56 sm:w-64 h-4 mt-5 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(56,189,248,0.28)_0%,rgba(0,0,0,0.88)_55%,transparent_75%)] pointer-events-none"
            />
          </motion.div>

          {/* Columna derecha */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6"
          >
            <h3
              className="text-xl sm:text-2xl font-bold text-white mb-2 tracking-tight"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              3 segundos, sin fricción
            </h3>
            <p className="text-sm sm:text-base text-[#A1A1AA] mb-8">
              La apoyás en el mostrador o caja. El cliente toca con el teléfono y listo.
            </p>

            <div className="border-t border-[#2A2A2A]">
              {steps.map((item) => (
                <div
                  key={item.step}
                  className="py-5 sm:py-6 border-b border-[#2A2A2A] flex items-start gap-4 sm:gap-5"
                >
                  <span className="font-mono text-xs sm:text-sm font-bold text-[#38BDF8] bg-[#0A5A8C]/20 border border-[#38BDF8]/30 px-2.5 py-1 rounded-md shrink-0 mt-0.5">
                    {item.step}
                  </span>
                  <div>
                    <h4
                      className="text-base sm:text-lg font-semibold text-white tracking-tight"
                      style={{ fontFamily: "var(--font-heading)" }}
                    >
                      {item.title}
                    </h4>
                    <p className="text-sm text-[#A1A1AA] mt-1 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}