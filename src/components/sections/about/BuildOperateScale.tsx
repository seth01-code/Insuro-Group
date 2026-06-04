"use client";
import { Hammer, Settings, TrendingUp, ArrowRight } from "lucide-react";

const steps = [
  {
    icon: Hammer,
    step: "01",
    title: "Build",
    desc: "We identify structural gaps across Africa's key sectors and build businesses from the ground up — with the right technology, team, and infrastructure.",
    points: ["Market research & validation", "Product & platform development", "Team building & operations setup"],
  },
  {
    icon: Settings,
    step: "02",
    title: "Operate",
    desc: "We don't hand off and walk away. We stay deeply involved in operations, driving execution, refining product-market fit, and building sustainable business models.",
    points: ["Hands-on operational involvement", "Performance monitoring & optimization", "Strategic partnerships & BD"],
  },
  {
    icon: TrendingUp,
    step: "03",
    title: "Scale",
    desc: "Once a model is proven, we scale aggressively — across geographies, customer segments, and product lines — using capital, technology, and group synergies.",
    points: ["Geographic expansion across Africa", "Capital deployment & growth funding", "Cross-subsidiary synergies"],
  },
];

export default function BuildOperateScale() {
  return (
    <section
      className="py-32 relative overflow-hidden"
      style={{ background: "linear-gradient(135deg, #081240 0%, #0D1F5C 60%, #1A3A8F 100%)" }}
    >
      {/* Dot grid */}
      <div
        className="absolute inset-0 pointer-events-none opacity-10"
        style={{
          backgroundImage: "radial-gradient(rgba(74,159,232,0.5) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6">

        <div className="flex items-center gap-3 mb-6">
          <span className="w-8 h-px" style={{ background: "#4a9fe8" }} />
          <span className="text-xs font-bold uppercase tracking-[0.15em]" style={{ color: "#4a9fe8" }}>
            Our Model
          </span>
        </div>

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white leading-[1.1] max-w-lg">
            Build. Operate.
            <br />
            <span
              style={{
                background: "linear-gradient(90deg, #4A9FE8, #7DBFF0)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Scale.
            </span>
          </h2>
          <p className="text-sm max-w-sm leading-relaxed" style={{ color: "rgba(255,255,255,0.5)" }}>
            Our three-stage model is what separates us from traditional holding companies
            and venture funds. We are operators first.
          </p>
        </div>

        {/* Steps */}
        <div className="grid md:grid-cols-3 gap-6">
          {steps.map((s, i) => {
            const Icon = s.icon;
            return (
              <div key={s.step} className="relative">
                {/* Arrow connector */}
                {i < steps.length - 1 && (
                  <div className="hidden md:flex absolute top-10 -right-3 z-10 items-center justify-center">
                    <ArrowRight size={20} style={{ color: "rgba(74,159,232,0.4)" }} />
                  </div>
                )}

                <div
                  className="p-8 rounded-2xl h-full transition-all duration-300 hover:-translate-y-1 group"
                  style={{
                    background: "rgba(255,255,255,0.04)",
                    border: "1px solid rgba(255,255,255,0.08)",
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLElement).style.background = "rgba(74,159,232,0.06)";
                    (e.currentTarget as HTMLElement).style.borderColor = "rgba(74,159,232,0.2)";
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,0.04)";
                    (e.currentTarget as HTMLElement).style.borderColor = "rgba(255,255,255,0.08)";
                  }}
                >
                  <div className="flex items-start justify-between mb-6">
                    <div
                      className="w-12 h-12 rounded-2xl flex items-center justify-center transition-all duration-300 group-hover:scale-110"
                      style={{
                        background: "linear-gradient(135deg, rgba(26,58,143,0.4), rgba(74,159,232,0.3))",
                        border: "1px solid rgba(74,159,232,0.3)",
                      }}
                    >
                      <Icon size={20} strokeWidth={1.75} style={{ color: "#4a9fe8" }} />
                    </div>
                    <span
                      className="text-4xl font-bold"
                      style={{ color: "rgba(74,159,232,0.15)" }}
                    >
                      {s.step}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-white mb-3">{s.title}</h3>
                  <p className="text-sm leading-relaxed mb-6" style={{ color: "rgba(255,255,255,0.55)" }}>
                    {s.desc}
                  </p>

                  <div className="flex flex-col gap-2">
                    {s.points.map((point) => (
                      <div key={point} className="flex items-center gap-2">
                        <div
                          className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                          style={{ background: "#4a9fe8" }}
                        />
                        <p className="text-xs" style={{ color: "rgba(255,255,255,0.4)" }}>
                          {point}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}