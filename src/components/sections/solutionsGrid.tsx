"use client";

import Link from "next/link";
import { ArrowUpRight, Truck, Cpu, Building2, TrendingUp, Shield } from "lucide-react";

const solutions = [
  {
    slug: "logistics",
    name: "Warehousing & Logistics",
    tagline: "Powering the movement of goods across Africa.",
    desc: "End-to-end logistics infrastructure including warehousing, freight movement, and supply chain solutions.",
    icon: Truck,
    serves: ["E-commerce", "SMEs", "Importers & Exporters", "3PLs"],
    accent: "#1A3A8F",
  },
  {
    slug: "technology",
    name: "Technology & Digital Infrastructure",
    tagline: "Building the infrastructure for Africa's digital economy.",
    desc: "Scalable technology platforms and digital infrastructure enabling businesses to operate and transact seamlessly.",
    icon: Cpu,
    serves: ["Startups", "Enterprises", "Financial Institutions", "Digital Platforms"],
    accent: "#4A9FE8",
  },
  {
    slug: "real-estate",
    name: "Real Estate",
    tagline: "Designing the future of living and working in Africa.",
    desc: "Modern residential and commercial projects combining smart technology, premium design, and long-term value.",
    icon: Building2,
    serves: ["HNWIs", "Homeowners", "Corporates", "Investors"],
    accent: "#1A3A8F",
  },
  {
    slug: "financial-services",
    name: "Financial Services",
    tagline: "Unlocking capital for Africa's growth.",
    desc: "Financial advisory and capital solutions across debt and equity markets for businesses, governments, and institutions.",
    icon: TrendingUp,
    serves: ["SMEs", "Corporates", "Financial Institutions", "Governments"],
    accent: "#4A9FE8",
  },
  {
    slug: "insurance",
    name: "Insurance Infrastructure",
    tagline: "Building the future of insurance in Africa.",
    desc: "The infrastructure layer for insurance in Africa — enabling access, distribution, and innovation across the ecosystem.",
    icon: Shield,
    serves: ["Insurers", "Businesses", "Individuals", "Insurtech Platforms"],
    accent: "#1A3A8F",
  },
];

export default function solutionsGrid() {
  return (
    <section
      className="py-32"
      style={{ background: "var(--bg-secondary)" }}
    >
      <div className="max-w-7xl mx-auto px-6">

        {/* Header */}
        <div className="flex items-center gap-3 mb-6">
          <span className="w-8 h-px" style={{ background: "#4a9fe8" }} />
          <span className="text-xs font-bold uppercase tracking-[0.15em]" style={{ color: "#4a9fe8" }}>
            Our Solutions
          </span>
        </div>

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <h2
            className="text-4xl md:text-5xl font-bold leading-[1.1] max-w-lg"
            style={{ color: "var(--text-primary)" }}
          >
            Five Businesses.
            <br />One Unified Group.
          </h2>
          <Link
            href="/solutions"
            className="inline-flex items-center gap-2 text-sm font-semibold group transition-all duration-200 flex-shrink-0"
            style={{ color: "#4a9fe8" }}
          >
            View all solutions
            <ArrowUpRight size={15} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </Link>
        </div>

        {/* Featured top two — large cards */}
        <div className="grid md:grid-cols-2 gap-5 mb-5">
          {solutions.slice(0, 2).map((s) => {
            const Icon = s.icon;
            return (
              <Link
                key={s.slug}
                href={`/solutions/${s.slug}`}
                className="group relative p-8 rounded-3xl overflow-hidden transition-all duration-400 hover:-translate-y-1.5"
                style={{
                  background: "var(--bg-card)",
                  border: "1px solid var(--border)",
                  boxShadow: "var(--card-shadow)",
                }}
              >
                {/* Hover gradient */}
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-400 pointer-events-none"
                  style={{
                    background: "linear-gradient(135deg, rgba(26,58,143,0.04), rgba(74,159,232,0.06))",
                  }}
                />

                {/* Icon */}
                <div
                  className="w-12 h-12 rounded-2xl flex items-center justify-center mb-6 transition-all duration-300 group-hover:scale-110"
                  style={{
                    background: "linear-gradient(135deg, rgba(26,58,143,0.1), rgba(74,159,232,0.15))",
                    border: "1px solid rgba(74,159,232,0.25)",
                  }}
                >
                  <Icon size={22} strokeWidth={1.75} style={{ color: "#4a9fe8" }} />
                </div>

                <h3
                  className="text-xl font-bold mb-2 group-hover:text-sky transition-colors duration-200"
                  style={{ color: "var(--text-primary)" }}
                >
                  {s.name}
                </h3>
                <p
                  className="text-sm font-medium mb-4"
                  style={{ color: "#4a9fe8" }}
                >
                  {s.tagline}
                </p>
                <p className="text-sm leading-relaxed mb-6" style={{ color: "var(--text-secondary)" }}>
                  {s.desc}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {s.serves.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs px-3 py-1 rounded-full font-medium"
                      style={{
                        background: "rgba(74,159,232,0.08)",
                        color: "#4a9fe8",
                        border: "1px solid rgba(74,159,232,0.15)",
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div
                  className="flex items-center gap-1.5 text-sm font-semibold group-hover:gap-2.5 transition-all duration-200"
                  style={{ color: "#4a9fe8" }}
                >
                  Learn more <ArrowUpRight size={14} />
                </div>
              </Link>
            );
          })}
        </div>

        {/* Bottom three — smaller cards */}
        <div className="grid md:grid-cols-3 gap-5">
          {solutions.slice(2).map((s) => {
            const Icon = s.icon;
            return (
              <Link
                key={s.slug}
                href={`/solutions/${s.slug}`}
                className="group relative p-6 rounded-3xl overflow-hidden transition-all duration-400 hover:-translate-y-1.5"
                style={{
                  background: "var(--bg-card)",
                  border: "1px solid var(--border)",
                  boxShadow: "var(--card-shadow)",
                }}
              >
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-400 pointer-events-none"
                  style={{
                    background: "linear-gradient(135deg, rgba(26,58,143,0.04), rgba(74,159,232,0.06))",
                  }}
                />

                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center mb-5 transition-all duration-300 group-hover:scale-110"
                  style={{
                    background: "linear-gradient(135deg, rgba(26,58,143,0.1), rgba(74,159,232,0.15))",
                    border: "1px solid rgba(74,159,232,0.25)",
                  }}
                >
                  <Icon size={18} strokeWidth={1.75} style={{ color: "#4a9fe8" }} />
                </div>

                <h3
                  className="text-lg font-bold mb-1.5 group-hover:text-sky transition-colors duration-200"
                  style={{ color: "var(--text-primary)" }}
                >
                  {s.name}
                </h3>
                <p className="text-xs font-medium mb-3" style={{ color: "#4a9fe8" }}>
                  {s.tagline}
                </p>
                <p className="text-sm leading-relaxed mb-5" style={{ color: "var(--text-secondary)" }}>
                  {s.desc}
                </p>

                <div className="flex flex-wrap gap-1.5 mb-5">
                  {s.serves.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs px-2.5 py-1 rounded-full font-medium"
                      style={{
                        background: "rgba(74,159,232,0.08)",
                        color: "#4a9fe8",
                        border: "1px solid rgba(74,159,232,0.15)",
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div
                  className="flex items-center gap-1.5 text-sm font-semibold group-hover:gap-2.5 transition-all duration-200"
                  style={{ color: "#4a9fe8" }}
                >
                  Learn more <ArrowUpRight size={14} />
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}