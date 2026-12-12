import { Navigation } from "@/components/navigation"
import { AuroraBackground } from "@/components/aurora-background"
import { HeroSection } from "@/components/sections/hero-section"
import { ProblemSection } from "@/components/sections/problem-section"
import { SystemPillars } from "@/components/sections/system-pillars"
import { NFCShowcase } from "@/components/sections/nfc-showcase"
import { ComparisonTable } from "@/components/sections/comparison-table"
import { CasesSection } from "@/components/sections/cases-section"
import { FAQSection } from "@/components/sections/faq-section"
import { CTASection } from "@/components/sections/cta-section"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <div className="relative min-h-screen bg-[#0A0A0A] text-white selection:bg-[#0A5A8C] selection:text-white">
      <AuroraBackground />
      <Navigation />

      <main className="relative z-10 flex flex-col">
        <HeroSection />
        <ProblemSection />
        <SystemPillars />
        <NFCShowcase />
        <ComparisonTable />
        <CasesSection />
        <FAQSection />
        <CTASection />
      </main>

      <Footer />
    </div>
  )
}
