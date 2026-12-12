export function AuroraBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-[#0A0A0A]"
    >
      {/* Dynamic Conic Light Sweep with Kore Blue & High-Cyan */}
      <div className="absolute left-1/2 top-1/2 h-[170vh] w-[170vh] -translate-x-1/2 -translate-y-1/2 opacity-70">
        <div className="blue-sweep h-full w-full rounded-full bg-[conic-gradient(from_0deg,_transparent_0deg,_rgba(10,90,140,0.22)_70deg,_transparent_140deg,_rgba(30,144,255,0.18)_220deg,_rgba(56,189,248,0.12)_280deg,_transparent_340deg)] blur-3xl animate-blue-sweep [mask-image:radial-gradient(circle_at_center,black_15%,transparent_72%)]" />
      </div>

      {/* Primary Luminous Aurora - Deep Kore Blue (#0A5A8C) */}
      <div className="aurora-blob absolute -top-1/4 -left-1/4 h-[85vh] w-[85vh] rounded-full bg-[radial-gradient(circle_at_center,_rgba(10,90,140,0.42),_transparent_65%)] blur-3xl animate-aurora-one" />

      {/* Secondary Aurora - High-Light Blue (#1E90FF) */}
      <div className="aurora-blob absolute top-1/4 -right-1/4 h-[90vh] w-[90vh] rounded-full bg-[radial-gradient(circle_at_center,_rgba(30,144,255,0.30),_transparent_65%)] blur-3xl animate-aurora-two" />

      {/* Ambient Accent Glow - Electric Cyan (#38BDF8) */}
      <div className="aurora-blob absolute bottom-0 left-1/3 h-[75vh] w-[75vh] rounded-full bg-[radial-gradient(circle_at_center,_rgba(56,189,248,0.18),_rgba(10,90,140,0.25),_transparent_65%)] blur-3xl animate-aurora-three" />

      {/* Undulating Data-Stream Band */}
      <div className="wave-drift absolute inset-x-0 top-1/4 h-[45vh] bg-[radial-gradient(ellipse_70%_50%_at_50%_50%,_rgba(30,144,255,0.20),_rgba(10,90,140,0.10),_transparent_75%)] blur-2xl animate-wave-drift" />

      {/* Subtle Architectural Grid (1px at 3.5% opacity) with Radial Mask */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(56,189,248,0.035)_1px,transparent_1px),linear-gradient(to_bottom,rgba(56,189,248,0.035)_1px,transparent_1px)] bg-[size:56px_56px] [mask-image:radial-gradient(ellipse_75%_65%_at_50%_40%,black_25%,transparent_85%)]" />

      {/* Atmospheric Vignette for Perfect Legibility */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,rgba(10,10,10,0.65)_100%)]" />
    </div>
  )
}
