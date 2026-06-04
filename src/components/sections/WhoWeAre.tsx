"use client";

import { useRef } from "react";
import { ArrowUpRight, Zap, Globe2, Layers3, Rocket } from "lucide-react";
import Link from "next/link";

const differentiators = [
  {
    icon: Layers3,
    title: "Builder + Operator Model",
    desc: "We don't just invest — we actively build and scale companies from the ground up.",
  },
  {
    icon: Globe2,
    title: "Pan-African Focus",
    desc: "Designed from day one to operate across multiple African markets at scale.",
  },
  {
    icon: Zap,
    title: "Technology-First",
    desc: "Every solution we build is powered by technology, ensuring scalability and long-term relevance.",
  },
  {
    icon: Rocket,
    title: "Execution Speed",
    desc: "We move fast, test quickly, and scale what works across industries.",
  },
];

export default function WhoWeAre() {
  return (
    <section className="py-32 overflow-hidden" style={{ background: "var(--bg-primary)" }}>
      <div className="max-w-7xl mx-auto px-6">

        {/* Top label */}
        <div className="flex items-center gap-3 mb-6">
          <span className="w-8 h-px" style={{ background: "#4a9fe8" }} />
          <span
            className="text-xs font-bold uppercase tracking-[0.15em]"
            style={{ color: "#4a9fe8" }}
          >
            Who We Are
          </span>
        </div>

        {/* Split layout */}
        <div className="grid lg:grid-cols-2 gap-16 items-start">

          {/* Left — headline + description */}
          <div>
            <h2
              className="text-4xl md:text-5xl font-bold leading-[1.1] mb-6"
              style={{ color: "var(--text-primary)" }}
            >
              A Group Built to
              <br />
              <span
                style={{
                  background: "linear-gradient(90deg, #1A3A8F, #4A9FE8)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                Power Africa's Growth.
              </span>
            </h2>

            <p className="text-base leading-relaxed mb-6" style={{ color: "var(--text-secondary)" }}>
              Insuro Africa Group is a pan-African technology and infrastructure group
              focused on building and scaling businesses across key sectors critical
              to Africa's growth.
            </p>
            <p className="text-base leading-relaxed mb-10" style={{ color: "var(--text-secondary)" }}>
              We operate as both a builder and operator — developing solutions,
              launching subsidiaries, and investing in platforms that solve real
              structural challenges across the continent. Founded in 2024 and
              headquartered in Lagos, Nigeria.
            </p>

            <Link
              href="/about"
              className="inline-flex items-center gap-2 text-sm font-semibold group transition-all duration-200"
              style={{ color: "#4a9fe8" }}
            >
              Learn more about us
              <ArrowUpRight
                size={15}
                className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200"
              />
            </Link>
          </div>

          {/* Right — differentiators */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {differentiators.map((d) => {
              const Icon = d.icon;
              return (
                <div
                  key={d.title}
                  className="p-6 rounded-2xl transition-all duration-300 group hover:-translate-y-1"
                  style={{
                    background: "var(--bg-card)",
                    border: "1px solid var(--border)",
                    boxShadow: "var(--card-shadow)",
                  }}
                >
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center mb-4 transition-all duration-300 group-hover:scale-110"
                    style={{
                      background: "linear-gradient(135deg, rgba(26,58,143,0.08), rgba(74,159,232,0.12))",
                      border: "1px solid rgba(74,159,232,0.2)",
                    }}
                  >
                    <Icon size={18} strokeWidth={1.75} style={{ color: "#4a9fe8" }} />
                  </div>
                  <h3
                    className="text-sm font-bold mb-2"
                    style={{ color: "var(--text-primary)" }}
                  >
                    {d.title}
                  </h3>
                  <p className="text-xs leading-relaxed" style={{ color: "var(--text-muted)" }}>
                    {d.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}