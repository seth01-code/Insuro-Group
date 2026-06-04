"use client";

import Link from "next/link";
import { Truck, Cpu, Building2, TrendingUp, Shield, LucideIcon, ArrowUpRight, ArrowLeft } from "lucide-react";


const iconMap: Record<string, LucideIcon> = {
  logistics: Truck,
  technology: Cpu,
  "real-estate": Building2,
  "financial-services": TrendingUp,
  insurance: Shield,
};

interface SubsidiaryPageProps {
  slug: string;
  number: string;
  name: string;
  tagline: string;
  desc: string;
  longDesc: string;
  serves: string[];
  offerings: { title: string; desc: string }[];
  whyUs: string[];
}

export default function SubsidiaryPage({
  slug, number, name, tagline, desc, longDesc,
  serves, offerings, whyUs,
}: SubsidiaryPageProps) {
  const Icon = iconMap[slug] || Truck;
  return (
    <>
      {/* Hero */}
      <section
        className="relative pt-40 pb-32 overflow-hidden"
        style={{ background: "linear-gradient(135deg, #081240 0%, #0D1F5C 60%, #1A3A8F 100%)" }}
      >
        <div
          className="absolute inset-0 pointer-events-none opacity-20"
          style={{
            backgroundImage: "radial-gradient(rgba(74,159,232,0.4) 1px, transparent 1px)",
            backgroundSize: "40px 40px",
          }}
        />
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: "radial-gradient(ellipse at 70% 40%, rgba(74,159,232,0.15) 0%, transparent 60%)",
          }}
        />
        <div
          className="absolute bottom-0 left-0 right-0 h-32 pointer-events-none"
          style={{ background: "linear-gradient(to top, #081240, transparent)" }}
        />

        <div className="relative z-10 max-w-7xl mx-auto px-6">
          {/* Back link */}
          <Link
            href="/solutions"
            className="inline-flex items-center gap-2 text-xs font-semibold mb-10 transition-all duration-200 hover:gap-3"
            style={{ color: "rgba(255,255,255,0.4)" }}
          >
            <ArrowLeft size={13} /> Back to Solutions
          </Link>

          <div className="flex items-center gap-3 mb-6">
            <span className="w-8 h-px" style={{ background: "#4a9fe8" }} />
            <span className="text-xs font-bold uppercase tracking-[0.15em]" style={{ color: "#4a9fe8" }}>
              {number}
            </span>
          </div>

          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.15em] mb-4" style={{ color: "#4a9fe8" }}>
                {tagline}
              </p>
              <h1 className="text-5xl md:text-6xl font-bold text-white leading-[1.05] mb-6">
                {name}
              </h1>
              <p className="text-lg leading-relaxed mb-8" style={{ color: "rgba(255,255,255,0.6)" }}>
                {desc}
              </p>
              <div className="flex flex-wrap gap-4">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 group"
                  style={{
                    background: "linear-gradient(135deg, #4A9FE8, #1A3A8F)",
                    boxShadow: "0 4px 24px rgba(74,159,232,0.3)",
                  }}
                >
                  Get Started
                  <ArrowUpRight size={14} strokeWidth={2.5} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold transition-all duration-300 hover:-translate-y-0.5 hover:bg-white/15"
                  style={{
                    color: "white",
                    border: "1px solid rgba(255,255,255,0.25)",
                    background: "rgba(255,255,255,0.08)",
                  }}
                >
                  Talk to Us
                </Link>
              </div>
            </div>

            {/* Icon display */}
            <div className="hidden lg:flex items-center justify-center">
              <div
                className="w-48 h-48 rounded-3xl flex items-center justify-center"
                style={{
                  background: "linear-gradient(135deg, rgba(26,58,143,0.3), rgba(74,159,232,0.2))",
                  border: "1px solid rgba(74,159,232,0.2)",
                  boxShadow: "0 32px 80px rgba(74,159,232,0.1)",
                }}
              >
                <Icon size={80} strokeWidth={1} style={{ color: "rgba(74,159,232,0.7)" }} />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About section */}
      <section className="py-24" style={{ background: "#081240" }}>
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2">
              <div className="flex items-center gap-3 mb-6">
                <span className="w-8 h-px" style={{ background: "#4a9fe8" }} />
                <span className="text-xs font-bold uppercase tracking-[0.15em]" style={{ color: "#4a9fe8" }}>
                  Overview
                </span>
              </div>
              <p className="text-base leading-relaxed mb-6" style={{ color: "rgba(255,255,255,0.6)" }}>
                {longDesc}
              </p>

              {/* Why us */}
              <div className="mt-10">
                <p className="text-sm font-bold text-white mb-5">Why Choose Us</p>
                <div className="flex flex-col gap-3">
                  {whyUs.map((point) => (
                    <div key={point} className="flex items-start gap-3">
                      <div
                        className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5"
                        style={{ background: "rgba(74,159,232,0.15)", border: "1px solid rgba(74,159,232,0.3)" }}
                      >
                        <div className="w-1.5 h-1.5 rounded-full" style={{ background: "#4a9fe8" }} />
                      </div>
                      <p className="text-sm leading-relaxed" style={{ color: "rgba(255,255,255,0.6)" }}>
                        {point}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Who we serve */}
            <div
              className="p-8 rounded-2xl h-fit"
              style={{
                background: "rgba(255,255,255,0.04)",
                border: "1px solid rgba(255,255,255,0.08)",
              }}
            >
              <p className="text-xs font-bold uppercase tracking-[0.15em] mb-5" style={{ color: "#4a9fe8" }}>
                Who We Serve
              </p>
              <div className="flex flex-col gap-3">
                {serves.map((s) => (
                  <div key={s} className="flex items-center gap-3">
                    <div className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: "#4a9fe8" }} />
                    <p className="text-sm text-white">{s}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Offerings */}
      <section className="py-24" style={{ background: "var(--bg-secondary)" }}>
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center gap-3 mb-6">
            <span className="w-8 h-px" style={{ background: "#4a9fe8" }} />
            <span className="text-xs font-bold uppercase tracking-[0.15em]" style={{ color: "#4a9fe8" }}>
              What We Offer
            </span>
          </div>

          <h2
            className="text-3xl md:text-4xl font-bold mb-16 max-w-lg leading-[1.1]"
            style={{ color: "var(--text-primary)" }}
          >
            Our Key
            <span
              className="ml-2"
              style={{
                background: "linear-gradient(90deg, #1A3A8F, #4A9FE8)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Offerings.
            </span>
          </h2>

          <div className="grid sm:grid-cols-2 lg:grid-cols-2 gap-5">
            {offerings.map((o) => (
              <div
                key={o.title}
                className="p-7 rounded-2xl group transition-all duration-300 hover:-translate-y-1"
                style={{
                  background: "var(--bg-card)",
                  border: "1px solid var(--border)",
                  boxShadow: "var(--card-shadow)",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.borderColor = "rgba(74,159,232,0.3)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.borderColor = "var(--border)";
                }}
              >
                <div
                  className="w-2 h-2 rounded-full mb-5"
                  style={{ background: "#4a9fe8" }}
                />
                <h3
                  className="text-base font-bold mb-2"
                  style={{ color: "var(--text-primary)" }}
                >
                  {o.title}
                </h3>
                <p className="text-sm leading-relaxed" style={{ color: "var(--text-muted)" }}>
                  {o.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24" style={{ background: "var(--bg-primary)" }}>
        <div className="max-w-7xl mx-auto px-6">
          <div
            className="relative rounded-3xl overflow-hidden px-10 py-20 text-center"
            style={{ background: "linear-gradient(135deg, #081240 0%, #0D1F5C 50%, #1A3A8F 100%)" }}
          >
            <div
              className="absolute inset-0 pointer-events-none"
              style={{ background: "radial-gradient(ellipse at 50% 0%, rgba(74,159,232,0.2) 0%, transparent 60%)" }}
            />
            <div className="relative z-10 max-w-xl mx-auto">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                Ready to get started with
                <span
                  className="block mt-1"
                  style={{
                    background: "linear-gradient(90deg, #4A9FE8, #7DBFF0)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    backgroundClip: "text",
                  }}
                >
                  {name}?
                </span>
              </h2>
              <p className="text-sm mb-8 leading-relaxed" style={{ color: "rgba(255,255,255,0.6)" }}>
                Talk to our team and discover how we can help your business grow.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-4">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 group"
                  style={{
                    background: "linear-gradient(135deg, #4A9FE8, #1A3A8F)",
                    boxShadow: "0 4px 24px rgba(74,159,232,0.3)",
                  }}
                >
                  Get in Touch
                  <ArrowUpRight size={15} strokeWidth={2.5} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </Link>
                <Link
                  href="/solutions"
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl text-sm font-semibold transition-all duration-300 hover:-translate-y-0.5 hover:bg-white/15"
                  style={{
                    color: "white",
                    border: "1px solid rgba(255,255,255,0.25)",
                    background: "rgba(255,255,255,0.08)",
                  }}
                >
                  View All Solutions
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}