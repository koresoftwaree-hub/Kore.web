import type { Metadata } from "next"
import { LinksClient } from "./links-client"

export const metadata: Metadata = {
  title: "kore. | Enlaces",
  description: "Acceso directo a todos los canales oficiales de kore. Sistema de Captación Local.",
  robots: {
    index: false,
    follow: true,
  },
}

export default function LinksPage() {
  return <LinksClient />
}
