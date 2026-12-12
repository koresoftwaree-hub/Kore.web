export interface VCardContact {
  fullName: string
  organization?: string
  title?: string
  phone: string
  email?: string
  url?: string
  note?: string
  address?: {
    street?: string
    city?: string
    region?: string
    postalCode?: string
    country?: string
  }
}

/**
 * Genera el contenido vCard 3.0 para un contacto.
 */
export function generateVCard(contact: VCardContact): string {
  const lines: string[] = [
    "BEGIN:VCARD",
    "VERSION:3.0",
    `FN:${contact.fullName}`,
    `N:;${contact.fullName};;;`,
  ]

  if (contact.organization) {
    lines.push(`ORG:${contact.organization}`)
  }
  if (contact.title) {
    lines.push(`TITLE:${contact.title}`)
  }
  if (contact.phone) {
    lines.push(`TEL;TYPE=CELL,VOICE:${contact.phone}`)
  }
  if (contact.email) {
    lines.push(`EMAIL;TYPE=INTERNET,PREF:${contact.email}`)
  }
  if (contact.url) {
    lines.push(`URL:${contact.url}`)
  }
  if (contact.note) {
    lines.push(`NOTE:${contact.note}`)
  }
  if (contact.address) {
    const { street = "", city = "", region = "", postalCode = "", country = "" } = contact.address
    lines.push(`ADR;TYPE=WORK:;;${street};${city};${region};${postalCode};${country}`)
  }

  lines.push("END:VCARD")
  return lines.join("\r\n")
}

/**
 * Descarga el archivo .vcf en el navegador del usuario.
 */
export function downloadVCard(contact: VCardContact, filename = "contacto-kore.vcf"): void {
  if (typeof window === "undefined") return

  const vcardData = generateVCard(contact)
  const blob = new Blob([vcardData], { type: "text/vcard;charset=utf-8" })
  const url = URL.createObjectURL(blob)
  const link = document.createElement("a")
  link.href = url
  link.setAttribute("download", filename)
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
  URL.revokeObjectURL(url)
}

/**
 * Contacto institucional predeterminado de Kore.
 */
export const KORE_CONTACT: VCardContact = {
  fullName: "Kore - Captación Local",
  organization: "kore.",
  title: "Sistema de Captación Local y Visibilidad Digital",
  phone: "+5492216714779",
  email: "kore.softwaree@gmail.com",
  url: "https://kore.com.ar",
  note: "Web ultrarrápida, posicionamiento en mapas (Google, Apple, Waze, IA) y placas NFC de mostrador.",
}
