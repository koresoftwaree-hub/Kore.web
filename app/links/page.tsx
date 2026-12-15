import type { Metadata } from "next"
import { LinksClient } from "./links-client"

export const metadata: Metadata = {
  title: "kore. | Enlaces",
  description: "Acceso directo a WhatsApp, sitio web y redes oficiales de kore.",
  robots: {
    index: false,
    follow: true,
  },
}

export default function LinksPage() {
  return <LinksClient />
}