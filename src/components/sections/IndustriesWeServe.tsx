"use client";

import Link from "next/link";
import { ArrowUpRight, ShoppingCart, Factory, Landmark, Building, HeartPulse, GraduationCap, Plane, Sprout } from "lucide-react";

const industries = [
  {
    icon: ShoppingCart,
    name: "E-Commerce & Retail",
    desc: "Powering online and offline commerce with logistics, payments, and infrastructure.",
    solutions: ["Logistics", "Technology"],
  },
  {
    icon: Factory,
    name: "Manufacturing & Trade",
    desc: "End-to-end supply chain, warehousing, and cross-border trade solutions.",
    solutions: ["Logistics", "Finance"],
  },
  {
    icon: Landmark,
    name: "Financial Institutions",
    desc: "Capital advisory, insurance infrastructure, and digital platform integrations.",
    solutions: ["Finance", "Insurance", "Technology"],
  },
  {
    icon: Building,
    name: "Real Estate & Construction",
    desc: "Smart property development and investment opportunities across Nigeria.",
    solutions: ["Real Estate", "Finance"],
  },
  {
    icon: HeartPulse,
    name: "Healthcare",
    desc: "Technology platforms and insurance infrastructure for healthcare providers.",
    solutions: ["Technology", "Insurance"],
  },
  {
    icon: GraduationCap,
    name: "Education",
    desc: "Digital infrastructure and payment solutions for educational institutions.",
    solutions: ["Technology", "Finance"],
  },
  {
    icon: Plane,
    name: "Travel & Hospitality",
    desc: "Logistics coordination, insurance products, and payment infrastructure.",
    solutions: ["Logistics", "Insurance"],
  },
  {
    icon: Sprout,
    name: "Agriculture & Agritech",
    desc: "Supply chain, financing, and technology solutions for the agricultural sector.",
    solutions: ["Logistics", "Finance", "Technology"],
  },
];

const solutionColors: Record<string, string> = {
  Logistics: "#1A3A8F",
  Technology: "#4A9FE8",
  Finance: "#0D1F5C",
  Insurance: "#7DBFF0",
  "Real Estate": "#2d5cc8",
};

export default function IndustriesWeServe() {
  return (
    <section className="py-32" style={{ background: "var(--bg-primary)" }}>
      <div className="max-w-7xl mx-auto px-6">

        {/* Header */}
        <div className="flex items-center gap-3 mb-6">
          <span className="w-8 h-px" style={{ background: "#4a9fe8" }} />
          <span className="text-xs font-bold uppercase tracking-[0.15em]" style={{ color: "#4a9fe8" }}>
            Industries We Serve
          </span>
        </div>

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <h2
            className="text-4xl md:text-5xl font-bold leading-[1.1] max-w-lg"
            style={{ color: "var(--text-primary)" }}
          >
            Built for Businesses
            <br />
            <span
              style={{
                background: "linear-gradient(90deg, #1A3A8F, #4A9FE8)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Across Every Sector.
            </span>
          </h2>
          <p
            className="text-sm max-w-sm leading-relaxed"
            style={{ color: "var(--text-secondary)" }}
          >
            From e-commerce to healthcare, our subsidiaries serve businesses
            across Africa's most dynamic and fast-growing industries.
          </p>
        </div>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {industries.map((ind) => {
            const Icon = ind.icon;
            return (
              <div
                key={ind.name}
                className="group p-6 rounded-2xl transition-all duration-300 hover:-translate-y-1 cursor-default"
                style={{
                  background: "var(--bg-card)",
                  border: "1px solid var(--border)",
                  boxShadow: "var(--card-shadow)",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.borderColor = "rgba(74,159,232,0.3)";
                  (e.currentTarget as HTMLElement).style.boxShadow = "0 8px 32px rgba(26,58,143,0.12)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.borderColor = "var(--border)";
                  (e.currentTarget as HTMLElement).style.boxShadow = "var(--card-shadow)";
                }}
              >
                {/* Icon */}
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center mb-4 transition-all duration-300 group-hover:scale-110"
                  style={{
                    background: "linear-gradient(135deg, rgba(26,58,143,0.08), rgba(74,159,232,0.12))",
                    border: "1px solid rgba(74,159,232,0.2)",
                  }}
                >
                  <Icon size={17} strokeWidth={1.75} style={{ color: "#4a9fe8" }} />
                </div>

                <h3
                  className="text-sm font-bold mb-2"
                  style={{ color: "var(--text-primary)" }}
                >
                  {ind.name}
                </h3>
                <p
                  className="text-xs leading-relaxed mb-4"
                  style={{ color: "var(--text-muted)" }}
                >
                  {ind.desc}
                </p>

                {/* Solution tags */}
                <div className="flex flex-wrap gap-1.5">
                  {ind.solutions.map((sol) => (
                    <span
                      key={sol}
                      className="text-[10px] px-2 py-0.5 rounded-full font-semibold text-white"
                      style={{
                        background: solutionColors[sol] || "#1A3A8F",
                        opacity: 0.85,
                      }}
                    >
                      {sol}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div
          className="mt-16 p-8 rounded-2xl flex flex-col md:flex-row items-center justify-between gap-6"
          style={{
            background: "var(--bg-card)",
            border: "1px solid var(--border)",
          }}
        >
          <div>
            <h3
              className="text-lg font-bold mb-1"
              style={{ color: "var(--text-primary)" }}
            >
              Don't see your industry?
            </h3>
            <p className="text-sm" style={{ color: "var(--text-muted)" }}>
              We're expanding across sectors. Let's talk about how we can serve your business.
            </p>
          </div>
          <Link
            href="/contact"
            className="flex-shrink-0 inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 group"
            style={{
              background: "linear-gradient(135deg, #1A3A8F 0%, #4A9FE8 100%)",
              boxShadow: "0 4px 20px rgba(26,58,143,0.25)",
            }}
          >
            Get in Touch
            <ArrowUpRight size={14} strokeWidth={2.5} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </Link>
        </div>
      </div>
    </section>
  );
}