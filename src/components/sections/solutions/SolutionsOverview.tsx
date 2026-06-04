"use client";

import Link from "next/link";
import { ArrowUpRight, Truck, Cpu, Building2, TrendingUp, Shield } from "lucide-react";

const solutions = [
  {
    slug: "logistics",
    name: "Warehousing & Logistics",
    tagline: "Powering the movement of goods across Africa.",
    desc: "End-to-end logistics infrastructure including warehousing, freight movement, and supply chain solutions that enable businesses to move goods efficiently across Africa and globally.",
    icon: Truck,
    serves: ["E-commerce businesses", "SMEs & large enterprises", "Importers & exporters", "3PL companies"],
    offerings: ["Aggregated shipping & freight", "Warehousing & fulfillment", "Cross-border logistics", "Supply chain optimization"],
    number: "01",
  },
  {
    slug: "technology",
    name: "Technology & Digital Infrastructure",
    tagline: "Building the infrastructure for Africa's digital economy.",
    desc: "Scalable technology platforms and digital infrastructure that enable businesses to operate, scale, and transact seamlessly in a digital-first economy.",
    icon: Cpu,
    serves: ["Startups and SMEs", "Enterprises", "Financial institutions", "Digital platforms"],
    offerings: ["Payment infrastructure & APIs", "Business management tools", "Enterprise software", "Platform integrations"],
    number: "02",
  },
  {
    slug: "real-estate",
    name: "Real Estate",
    tagline: "Designing the future of living and working in Africa.",
    desc: "Modern residential and commercial real estate projects that combine smart technology, premium design, and long-term investment value.",
    icon: Building2,
    serves: ["High-net-worth individuals", "Homeowners", "Corporates & businesses", "Real estate investors"],
    offerings: ["Residential developments", "Commercial spaces", "Smart tech-enabled buildings", "Property investment"],
    number: "03",
  },
  {
    slug: "financial-services",
    name: "Financial Services",
    tagline: "Unlocking capital for Africa's growth.",
    desc: "Financial advisory and capital solutions across debt and equity markets, supporting businesses, governments, and institutions in raising and structuring capital.",
    icon: TrendingUp,
    serves: ["Startups and SMEs", "Corporates", "Financial institutions", "Governments & agencies"],
    offerings: ["Capital raising (debt & equity)", "M&A advisory", "Project finance", "Loan syndication"],
    number: "04",
  },
  {
    slug: "insurance",
    name: "Insurance Infrastructure",
    tagline: "Building the future of insurance in Africa.",
    desc: "The infrastructure layer for insurance in Africa — enabling access, distribution, and innovation across the entire insurance ecosystem.",
    icon: Shield,
    serves: ["Insurance companies", "Businesses", "Individuals", "Insurtech platforms"],
    offerings: ["Insurance advisory", "Embedded insurance", "Distribution platforms", "Insurer partnerships"],
    number: "05",
  },
];

export default function SolutionsOverview() {
  return (
    <section className="py-24" style={{ background: "#081240" }}>
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col gap-6">
          {solutions.map((s, i) => {
            const Icon = s.icon;
            const isEven = i % 2 === 1;
            return (
              <div
                key={s.slug}
                className="group grid lg:grid-cols-2 gap-0 rounded-3xl overflow-hidden transition-all duration-300 hover:-translate-y-1"
                style={{
                  border: "1px solid rgba(255,255,255,0.08)",
                }}
              >
                {/* Content side */}
                <div
                  className={`p-10 flex flex-col justify-between ${isEven ? "lg:order-2" : ""}`}
                  style={{ background: "rgba(255,255,255,0.04)" }}
                >
                  <div>
                    <div className="flex items-start justify-between mb-6">
                      <div
                        className="w-12 h-12 rounded-2xl flex items-center justify-center transition-all duration-300 group-hover:scale-110"
                        style={{
                          background: "linear-gradient(135deg, rgba(26,58,143,0.4), rgba(74,159,232,0.3))",
                          border: "1px solid rgba(74,159,232,0.3)",
                        }}
                      >
                        <Icon size={22} strokeWidth={1.75} style={{ color: "#4a9fe8" }} />
                      </div>
                      <span
                        className="text-5xl font-bold"
                        style={{ color: "rgba(74,159,232,0.1)" }}
                      >
                        {s.number}
                      </span>
                    </div>

                    <p className="text-xs font-bold uppercase tracking-[0.15em] mb-3" style={{ color: "#4a9fe8" }}>
                      {s.tagline}
                    </p>
                    <h2 className="text-2xl font-bold text-white mb-4">{s.name}</h2>
                    <p className="text-sm leading-relaxed mb-8" style={{ color: "rgba(255,255,255,0.55)" }}>
                      {s.desc}
                    </p>
                  </div>

                  <Link
                    href={`/solutions/${s.slug}`}
                    className="inline-flex items-center gap-2 text-sm font-semibold group/link transition-all duration-200"
                    style={{ color: "#4a9fe8" }}
                  >
                    Explore {s.name.split(" ")[0]}
                    <ArrowUpRight
                      size={15}
                      className="group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-transform duration-200"
                    />
                  </Link>
                </div>

                {/* Details side */}
                <div
                  className={`p-10 ${isEven ? "lg:order-1" : ""}`}
                  style={{
                    background: "rgba(255,255,255,0.02)",
                    borderLeft: isEven ? "none" : "1px solid rgba(255,255,255,0.06)",
                    borderRight: isEven ? "1px solid rgba(255,255,255,0.06)" : "none",
                  }}
                >
                  <div className="mb-8">
                    <p
                      className="text-[10px] font-bold uppercase tracking-[0.15em] mb-4"
                      style={{ color: "rgba(255,255,255,0.3)" }}
                    >
                      Who We Serve
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {s.serves.map((tag) => (
                        <span
                          key={tag}
                          className="text-xs px-3 py-1.5 rounded-full font-medium"
                          style={{
                            background: "rgba(74,159,232,0.08)",
                            color: "rgba(255,255,255,0.7)",
                            border: "1px solid rgba(74,159,232,0.15)",
                          }}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div>
                    <p
                      className="text-[10px] font-bold uppercase tracking-[0.15em] mb-4"
                      style={{ color: "rgba(255,255,255,0.3)" }}
                    >
                      Key Offerings
                    </p>
                    <div className="grid grid-cols-1 gap-2">
                      {s.offerings.map((item) => (
                        <div key={item} className="flex items-center gap-3">
                          <div
                            className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                            style={{ background: "#4a9fe8" }}
                          />
                          <p className="text-sm" style={{ color: "rgba(255,255,255,0.6)" }}>
                            {item}
                          </p>
                        </div>
                      ))}
                    </div>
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