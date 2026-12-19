"use client"

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { motion } from "motion/react"

const faqs = [
  {
    q: "¿Cuánto tiempo demora la implementación completa del sistema?",
    a: "La puesta en marcha completa (sitio web de alta velocidad, optimización y verificación de fichas en Google Maps y entrega de la placa física NFC grabada) toma entre 7 días, o menos según demanda.",
  },
  {
    q: "¿Tengo que saber de programación o tecnología para usarlo?",
    a: "Absolutamente nada. En Kore nos encargamos del 100% de la arquitectura técnica, configuración de dominios, hosting, diseño responsive y grabación del chip NFC. Vos solo recibís la placa lista para colocar en el mostrador y los accesos a tu web.",
  },
  {
    q: "¿Cómo funciona exactamente la placa física NFC en el mostrador?",
    a: "Es una placa grabada en láser con chip NFC interno y código QR de alta resolución. Cuando el cliente apoya la parte trasera de su celular o escanea el QR, su navegador abre inmediatamente tu ficha de Google Reviews para calificar en un segundo.",
  },
  {
    q: "¿Por qué es mejor tener una web propia que depender solo de Instagram o Linktree?",
    a: "En Instagram el contenido desaparece y el algoritmo decide quién te ve. Linktree es un servicio ajeno que cobra mensualidades y no te posiciona en Google. Con tu web y /links bajo tu propio dominio (.com), tu negocio gana autoridad, carga en menos de un segundo y capta a quien busca en Google o consulta a una IA.",
  },
  {
    q: "¿Tiene un costo de mantenimiento mensual?",
    a: "Sí, el sistema cuenta con un abono mensual accesible para que vos no tengas que ocuparte de nada técnico. Incluye el funcionamiento continuo de tu web y tu dominio, cambios rápidos cuando necesites actualizar horarios, fotos o servicios, el seguimiento de tu perfil en Google Maps y cambios en la web. Vos te enfocás en atender tu negocio y nosotros mantenemos todo andando y al día.",
  },
  {
    q: "¿Por qué importa tanto que mis clientes dejen reseñas de 5 estrellas?",
    a: "Acondicionar bien tu web y tu perfil de Google es la base indispensable, pero es la mitad del trabajo. Por cómo funcionan hoy Google Maps y los agentes de IA, cuando dos negocios ofrecen lo mismo en la zona, siempre muestran y recomiendan primero al que demuestra confianza real y reciente de sus clientes. Cada reseña de 5 estrellas confirma que tu local cumple lo que promete, te hace subir posiciones frente a la competencia y termina de convencer a quien está buscando dónde ir. Por eso mismo incluimos la placa NFC en tu mostrador: para que sumar esas 5 estrellas todos los días sea cuestión de un toque.",
  },
]

export function FAQSection() {
  return (
    <section
      id="faq"
      className="scroll-mt-20 py-24 px-6 lg:px-12 border-t border-[#2A2A2A] bg-[#0A0A0A] relative overflow-hidden"
    >
      <div className="max-w-4xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <span className="text-xs font-mono uppercase tracking-widest text-[#38BDF8] bg-[#0A5A8C]/15 border border-[#38BDF8]/30 px-3.5 py-1 rounded-full inline-block mb-4 shadow-[0_0_15px_rgba(10,90,140,0.25)]">
            Preguntas Frecuentes
          </span>
          <h2
            className="text-2xl sm:text-4xl font-bold text-white tracking-tight mb-4"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            Todo lo que necesitás saber sobre el Sistema Kore
          </h2>
          <p className="text-sm sm:text-base text-[#A1A1AA]">
            Respuestas claras y directas a las dudas más habituales de dueños de locales y profesionales.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="rounded-2xl border border-[#2A2A2A] bg-[#121212]/85 backdrop-blur-xl p-6 sm:p-8 shadow-[0_20px_50px_rgba(0,0,0,0.7)]"
        >
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, i) => (
              <AccordionItem
                key={i}
                value={`item-${i}`}
                className="border-b border-[#2A2A2A]/70 py-1 transition-colors hover:border-[#38BDF8]/40"
              >
                <AccordionTrigger className="text-left text-sm sm:text-base font-medium text-white hover:text-[#38BDF8] hover:no-underline transition-colors py-4">
                  {faq.q}
                </AccordionTrigger>
                <AccordionContent className="text-xs sm:text-sm text-[#A1A1AA] leading-relaxed pt-1 pb-4">
                  {faq.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>
      </div>
    </section>
  )
}