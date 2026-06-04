import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export default function CTABanner() {
  return (
    <section className="py-32" style={{ background: "var(--bg-primary)" }}>
      <div className="max-w-7xl mx-auto px-6">
        <div
          className="relative rounded-3xl overflow-hidden px-10 py-20 text-center"
          style={{
            background: "linear-gradient(135deg, #081240 0%, #0D1F5C 50%, #1A3A8F 100%)",
          }}
        >
          {/* Background glow */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background: "radial-gradient(ellipse at 50% 0%, rgba(74,159,232,0.2) 0%, transparent 60%)",
            }}
          />

          {/* Decorative dots */}
          <div className="absolute top-8 left-8 w-2 h-2 rounded-full" style={{ background: "rgba(74,159,232,0.4)" }} />
          <div className="absolute top-16 left-20 w-1 h-1 rounded-full" style={{ background: "rgba(255,255,255,0.2)" }} />
          <div className="absolute bottom-8 right-8 w-2 h-2 rounded-full" style={{ background: "rgba(74,159,232,0.4)" }} />
          <div className="absolute bottom-16 right-20 w-1 h-1 rounded-full" style={{ background: "rgba(255,255,255,0.2)" }} />

          <div className="relative z-10 max-w-2xl mx-auto">
            <p
              className="text-xs font-bold uppercase tracking-[0.15em] mb-6"
              style={{ color: "rgba(74,159,232,0.9)" }}
            >
              Let's Build Together
            </p>
            <h2 className="text-4xl md:text-5xl font-bold text-white leading-[1.1] mb-6">
              Ready to Power
              <br />
              <span
                style={{
                  background: "linear-gradient(90deg, #4A9FE8, #7DBFF0)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                Africa's Future?
              </span>
            </h2>
            <p className="text-base mb-10 leading-relaxed" style={{ color: "rgba(255,255,255,0.6)" }}>
              Whether you're an investor, a business looking to scale, or a partner
              ready to build — we want to hear from you.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-4">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl group"
                style={{
                  background: "linear-gradient(135deg, #4A9FE8, #1A3A8F)",
                  boxShadow: "0 4px 24px rgba(74,159,232,0.3)",
                }}
              >
                Get in Touch
                <ArrowUpRight size={15} strokeWidth={2.5} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </Link>
              <Link
                href="/about"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl text-sm font-semibold transition-all duration-300 hover:-translate-y-0.5 hover:bg-white/15"
                style={{
                  color: "white",
                  border: "1px solid rgba(255,255,255,0.25)",
                  background: "rgba(255,255,255,0.08)",
                  backdropFilter: "blur(10px)",
                }}
              >
                Learn About Us
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}