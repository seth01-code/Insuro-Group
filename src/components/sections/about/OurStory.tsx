"use client";
import { MapPin, Calendar, TrendingUp } from "lucide-react";

const milestones = [
  {
    icon: Calendar,
    year: "2024",
    title: "Founded",
    desc: "Insuro Africa Group was established in Lagos, Nigeria with a clear mandate — build the systems powering Africa's next phase of growth.",
  },
  {
    icon: MapPin,
    year: "Lagos",
    title: "Headquartered in Nigeria",
    desc: "Nigeria is Africa's largest economy and our primary market. We are building here first, with a clear expansion roadmap across the continent.",
  },
  {
    icon: TrendingUp,
    year: "5",
    title: "Active Subsidiaries",
    desc: "From day one we launched across five critical sectors — logistics, technology, real estate, financial services, and insurance infrastructure.",
  },
];

export default function OurStory() {
  return (
    <section className="py-32" style={{ background: "var(--bg-secondary)" }}>
      <div className="max-w-7xl mx-auto px-6">

        <div className="flex items-center gap-3 mb-6">
          <span className="w-8 h-px" style={{ background: "#4a9fe8" }} />
          <span className="text-xs font-bold uppercase tracking-[0.15em]" style={{ color: "#4a9fe8" }}>
            Our Story
          </span>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* Left */}
          <div>
            <h2
              className="text-4xl md:text-5xl font-bold leading-[1.1] mb-6"
              style={{ color: "var(--text-primary)" }}
            >
              Built from a
              <br />
              <span
                style={{
                  background: "linear-gradient(90deg, #1A3A8F, #4A9FE8)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                Conviction About Africa.
              </span>
            </h2>
            <p
              className="text-base leading-relaxed mb-5"
              style={{ color: "var(--text-secondary)" }}
            >
              Insuro Africa Group was born from a simple but powerful belief — that
              Africa's most critical growth sectors are deeply underserved, and that
              the right combination of technology, capital, and execution can change that.
            </p>
            <p
              className="text-base leading-relaxed mb-5"
              style={{ color: "var(--text-secondary)" }}
            >
              We didn't start as a holding company that acquired businesses. We started
              as builders — identifying the gaps, designing the solutions, and launching
              subsidiaries that address real structural challenges across the continent.
            </p>
            <p
              className="text-base leading-relaxed"
              style={{ color: "var(--text-secondary)" }}
            >
              Today, we operate five active business units from our Lagos headquarters,
              with an ambitious pan-African expansion roadmap already in motion.
            </p>
          </div>

          {/* Right — milestones */}
          <div className="flex flex-col gap-5">
            {milestones.map((m, i) => {
              const Icon = m.icon;
              return (
                <div
                  key={i}
                  className="flex gap-5 p-6 rounded-2xl transition-all duration-300 group hover:-translate-y-0.5"
                  style={{
                    background: "var(--bg-card)",
                    border: "1px solid var(--border)",
                    boxShadow: "var(--card-shadow)",
                  }}
                >
                  <div
                    className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0 transition-all duration-300 group-hover:scale-110"
                    style={{
                      background: "linear-gradient(135deg, rgba(26,58,143,0.08), rgba(74,159,232,0.12))",
                      border: "1px solid rgba(74,159,232,0.2)",
                    }}
                  >
                    <Icon size={18} strokeWidth={1.75} style={{ color: "#4a9fe8" }} />
                  </div>
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span
                        className="text-xs font-bold"
                        style={{ color: "#4a9fe8" }}
                      >
                        {m.year}
                      </span>
                      <span
                        className="text-sm font-bold"
                        style={{ color: "var(--text-primary)" }}
                      >
                        {m.title}
                      </span>
                    </div>
                    <p className="text-sm leading-relaxed" style={{ color: "var(--text-muted)" }}>
                      {m.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}