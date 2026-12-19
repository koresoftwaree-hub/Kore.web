// app/robots.ts
import type { MetadataRoute } from "next"

export const dynamic = "force-static"

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: "/links/",
    },
    sitemap: "https://digital-kore.com.ar/sitemap.xml",
  }
}