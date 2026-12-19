import type { Metadata } from 'next'
import { Space_Grotesk, Inter } from 'next/font/google'
import Script from 'next/script'
import './globals.css'

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-heading',
  display: 'swap',
})

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-body',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL('https://digital-kore.com.ar'),
  title: {
    default: 'kore. | Web, Google Maps y Visibilidad Local para Negocios en La Plata',
    template: '%s | kore.',
  },
  description:
    'Sistema de visibilidad local para comercios y profesionales en La Plata. Web propia ultrarrápida, optimización en Google Maps, placa NFC para reseñas y presencia en agentes de IA.',
  keywords: [
    'diseño web La Plata',
    'posicionamiento Google Maps La Plata',
    'páginas web para negocios La Plata',
    'placa NFC reseñas Google',
    'visibilidad local comercios',
    'kore digital',
  ],
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'es_AR',
    url: 'https://digital-kore.com.ar/',
    siteName: 'kore.',
    title: 'kore. | Hacé que tu negocio sea la primera opción en tu ciudad',
    description:
      'Conectamos tu página web, Google Maps y reseñas con placa NFC directo a tu WhatsApp.',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'kore. — Sistema de Visibilidad Local',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'kore. | Visibilidad Local y Web para Negocios',
    description:
      'Web propia, Google Maps optimizado y placa NFC para reseñas en un solo sistema.',
    images: ['/og-image.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-snippet': -1,
      'max-image-preview': 'large',
    },
  },
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'ProfessionalService',
      '@id': 'https://digital-kore.com.ar/#organization',
      name: 'kore.',
      url: 'https://digital-kore.com.ar/',
      logo: 'https://digital-kore.com.ar/icon.jpg',
      image: 'https://digital-kore.com.ar/og-image.jpg',
      email: 'kore.softwaree@gmail.com',
      telephone: '+54-9-221-671-4779',
      description:
        'Sistema integral de visibilidad local para comercios y empresas: desarrollo web rápido, menú de enlaces propio, posicionamiento en Google Maps, placas físicas NFC + QR para reseñas y optimización para agentes de IA.',
      areaServed: [
        { '@type': 'City', name: 'La Plata' },
        { '@type': 'Place', name: 'City Bell' },
        { '@type': 'Place', name: 'Lisandro Olmos' },
        { '@type': 'Place', name: 'Tolosa' },
        { '@type': 'Place', name: 'Ensenada' },
      ],
      sameAs: ['https://www.instagram.com/digital.kore'],
      knowsAbout: [
        'Desarrollo Web Local',
        'Optimización de Google Business Profile y Google Maps',
        'Placas NFC y QR para reseñas de Google',
        'Visibilidad de negocios en agentes de IA',
      ],
    },
    {
      '@type': 'FAQPage',
      '@id': 'https://digital-kore.com.ar/#faq',
      mainEntity: [
        {
          '@type': 'Question',
          name: '¿Cuánto tiempo demora la implementación completa del sistema?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'La puesta en marcha completa (sitio web de alta velocidad, optimización y verificación de fichas en Google Maps y entrega de la placa física NFC grabada) toma entre 7 días, o menos según demanda.',
          },
        },
        {
          '@type': 'Question',
          name: '¿Tengo que saber de programación o tecnología para usarlo?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Absolutamente nada. En Kore nos encargamos del 100% de la arquitectura técnica, configuración de dominios, hosting, diseño responsive y grabación del chip NFC. Vos solo recibís la placa lista para colocar en el mostrador y los accesos a tu web.',
          },
        },
        {
          '@type': 'Question',
          name: '¿Cómo funciona exactamente la placa física NFC en el mostrador?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Es una placa grabada en láser con chip NFC interno y código QR de alta resolución. Cuando el cliente apoya la parte trasera de su celular o escanea el QR, su navegador abre inmediatamente tu ficha de Google Reviews para calificar en un segundo.',
          },
        },
        {
          '@type': 'Question',
          name: '¿Por qué es mejor tener una web propia que depender solo de Instagram o Linktree?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'En Instagram el contenido desaparece y el algoritmo decide quién te ve. Linktree es un servicio ajeno que cobra mensualidades y no te posiciona en Google. Con tu web y /links bajo tu propio dominio (.com), tu negocio gana autoridad, carga en menos de un segundo y capta a quien busca en Google o consulta a una IA.',
          },
        },
        {
          '@type': 'Question',
          name: '¿Tiene un costo de mantenimiento mensual?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Sí, el sistema cuenta con un abono mensual accesible para que vos no tengas que ocuparte de nada técnico. Incluye el funcionamiento continuo de tu web y tu dominio, cambios rápidos cuando necesites actualizar horarios, fotos o servicios, el seguimiento de tu perfil en Google Maps y cambios en la web. Vos te enfocás en atender tu negocio y nosotros mantenemos todo andando y al día.',
          },
        },
        {
          '@type': 'Question',
          name: '¿Por qué importa tanto que mis clientes dejen reseñas de 5 estrellas?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Acondicionar bien tu web y tu perfil de Google es la base indispensable, pero es la mitad del trabajo. Por cómo funcionan hoy Google Maps y los agentes de IA, cuando dos negocios ofrecen lo mismo en la zona, siempre muestran y recomiendan primero al que demuestra confianza real y reciente de sus clientes. Cada reseña de 5 estrellas confirma que tu local cumple lo que promete, te hace subir posiciones frente a la competencia y termina de convencer a quien está buscando dónde ir. Por eso mismo incluimos la placa NFC en tu mostrador: para que sumar esas 5 estrellas todos los días sea cuestión de un toque.',
          },
        },
      ],
    },
  ],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es" className="bg-background">
      <body className={`${spaceGrotesk.variable} ${inter.variable} font-sans antialiased`}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
        <Script id="microsoft-clarity" strategy="afterInteractive">
          {`
            (function() {
              try {
                var urlParams = new URLSearchParams(window.location.search);
                if (urlParams.get('admin') === 'true') {
                  localStorage.setItem('kore_exclude_clarity', '1');
                } else if (urlParams.get('admin') === 'false') {
                  localStorage.removeItem('kore_exclude_clarity');
                }
              } catch (e) {}

              if (window.location.hostname !== 'digital-kore.com.ar') return;

              try {
                if (localStorage.getItem('kore_exclude_clarity') === '1') return;
              } catch (e) {}

              (function(c,l,a,r,i,t,y){
                c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
                t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
                y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
              })(window, document, "clarity", "script", "ztkctg44mq");

              if (!window.__kore_clarity_wa_listener) {
                window.__kore_clarity_wa_listener = true;
                document.addEventListener('click', function(e) {
                  var target = e.target;
                  var anchor = target && target.closest ? target.closest('a') : null;
                  if (!anchor || !anchor.href) return;
                  if (anchor.href.indexOf('wa.me') !== -1 || anchor.href.indexOf('api.whatsapp.com') !== -1) {
                    if (typeof window.clarity === 'function') {
                      window.clarity('set', 'whatsapp_page', window.location.pathname);
                      window.clarity('event', 'whatsapp_click');
                    }
                  }
                });
              }
            })();
          `}
        </Script>
      </body>
    </html>
  )
}