"use client";

import { Layers3, Globe2, Zap, Rocket, ArrowUpRight } from "lucide-react";
import Link from "next/link";

const differentiators = [
  {
    icon: Layers3,
    title: "Builder + Operator Model",
    desc: "We don't just invest — we actively build and scale companies from the ground up, staying involved through every stage of growth.",
    stat: "End-to-end",
    statLabel: "Involvement",
  },
  {
    icon: Globe2,
    title: "Pan-African Focus",
    desc: "Designed from day one to operate across multiple African markets. Nigeria-first, Africa-always.",
    stat: "54",
    statLabel: "African Markets",
  },
  {
    icon: Zap,
    title: "Technology-First Strategy",
    desc: "Every solution we build is powered by technology, ensuring scalability, efficiency, and long-term relevance across all sectors.",
    stat: "100%",
    statLabel: "Tech-Powered",
  },
  {
    icon: Rocket,
    title: "Execution Speed",
    desc: "We move fast, test quickly, and scale what works. Our lean structure means decisions happen fast and opportunities aren't missed.",
    stat: "2024",
    statLabel: "Founded & Active",
  },
];

export default function WhyChooseUs() {
  return (
    <section
      className="py-32 relative overflow-hidden"
      style={{ background: "linear-gradient(135deg, #081240 0%, #0D1F5C 60%, #1A3A8F 100%)" }}
    >
      {/* Background glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: "radial-gradient(ellipse at 30% 50%, rgba(74,159,232,0.12) 0%, transparent 60%)",
        }}
      />

      {/* Dot grid pattern */}
      <div
        className="absolute inset-0 pointer-events-none opacity-20"
        style={{
          backgroundImage: "radial-gradient(rgba(74,159,232,0.4) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6">

        {/* Header */}
        <div className="flex items-center gap-3 mb-6">
          <span className="w-8 h-px" style={{ background: "#4a9fe8" }} />
          <span className="text-xs font-bold uppercase tracking-[0.15em]" style={{ color: "#4a9fe8" }}>
            Why Insuro Africa
          </span>
        </div>

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white leading-[1.1] max-w-lg">
            Built Different.
            <br />
            <span
              style={{
                background: "linear-gradient(90deg, #4A9FE8, #7DBFF0)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Built for Africa.
            </span>
          </h2>
          <p
            className="text-sm max-w-sm leading-relaxed"
            style={{ color: "rgba(255,255,255,0.5)" }}
          >
            We combine the agility of a startup with the infrastructure of a group —
            moving fast across sectors that matter most.
          </p>
        </div>

        {/* Cards grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
          {differentiators.map((d) => {
            const Icon = d.icon;
            return (
              <div
                key={d.title}
                className="group p-6 rounded-2xl transition-all duration-300 hover:-translate-y-1.5 flex flex-col"
                style={{
                  background: "rgba(255,255,255,0.05)",
                  border: "1px solid rgba(255,255,255,0.1)",
                  backdropFilter: "blur(10px)",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.background = "rgba(74,159,232,0.08)";
                  (e.currentTarget as HTMLElement).style.borderColor = "rgba(74,159,232,0.3)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,0.05)";
                  (e.currentTarget as HTMLElement).style.borderColor = "rgba(255,255,255,0.1)";
                }}
              >
                {/* Icon */}
                <div
                  className="w-11 h-11 rounded-xl flex items-center justify-center mb-5 transition-all duration-300 group-hover:scale-110"
                  style={{
                    background: "linear-gradient(135deg, rgba(26,58,143,0.4), rgba(74,159,232,0.3))",
                    border: "1px solid rgba(74,159,232,0.3)",
                  }}
                >
                  <Icon size={19} strokeWidth={1.75} style={{ color: "#4a9fe8" }} />
                </div>

                {/* Stat */}
                <div className="mb-4">
                  <span
                    className="text-2xl font-bold"
                    style={{
                      background: "linear-gradient(90deg, #fff, #7DBFF0)",
                      WebkitBackgroundClip: "text",
                      WebkitTextFillColor: "transparent",
                      backgroundClip: "text",
                    }}
                  >
                    {d.stat}
                  </span>
                  <p className="text-xs mt-0.5" style={{ color: "rgba(255,255,255,0.4)" }}>
                    {d.statLabel}
                  </p>
                </div>

                <h3 className="text-sm font-bold text-white mb-2">{d.title}</h3>
                <p className="text-xs leading-relaxed flex-1" style={{ color: "rgba(255,255,255,0.55)" }}>
                  {d.desc}
                </p>
              </div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="mt-16 flex items-center justify-center">
          <Link
            href="/about"
            className="inline-flex items-center gap-2 text-sm font-semibold group transition-all duration-200"
            style={{ color: "#4a9fe8" }}
          >
            Learn more about how we work
            <ArrowUpRight
              size={15}
              className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200"
            />
          </Link>
        </div>
      </div>
    </section>
  );
}