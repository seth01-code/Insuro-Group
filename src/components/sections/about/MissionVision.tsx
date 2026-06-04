"use client";
import { Target, Eye } from "lucide-react";

export default function MissionVision() {
  return (
    <section className="py-24" style={{ background: "#081240" }}>
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-6">

          {/* Mission */}
          <div
            className="p-10 rounded-3xl relative overflow-hidden group"
            style={{
              background: "rgba(255,255,255,0.04)",
              border: "1px solid rgba(255,255,255,0.08)",
            }}
          >
            <div
              className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
              style={{
                background: "radial-gradient(ellipse at 0% 0%, rgba(74,159,232,0.08) 0%, transparent 70%)",
              }}
            />
            <div
              className="w-12 h-12 rounded-2xl flex items-center justify-center mb-6"
              style={{
                background: "linear-gradient(135deg, rgba(26,58,143,0.4), rgba(74,159,232,0.3))",
                border: "1px solid rgba(74,159,232,0.3)",
              }}
            >
              <Target size={22} strokeWidth={1.75} style={{ color: "#4a9fe8" }} />
            </div>
            <p
              className="text-xs font-bold uppercase tracking-[0.15em] mb-4"
              style={{ color: "#4a9fe8" }}
            >
              Our Mission
            </p>
            <p className="text-xl md:text-2xl font-bold text-white leading-relaxed">
              To build and scale technology-driven solutions that unlock opportunity,
              improve lives, and accelerate economic growth across Africa.
            </p>
          </div>

          {/* Vision */}
          <div
            className="p-10 rounded-3xl relative overflow-hidden group"
            style={{
              background: "rgba(255,255,255,0.04)",
              border: "1px solid rgba(255,255,255,0.08)",
            }}
          >
            <div
              className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
              style={{
                background: "radial-gradient(ellipse at 100% 0%, rgba(74,159,232,0.08) 0%, transparent 70%)",
              }}
            />
            <div
              className="w-12 h-12 rounded-2xl flex items-center justify-center mb-6"
              style={{
                background: "linear-gradient(135deg, rgba(26,58,143,0.4), rgba(74,159,232,0.3))",
                border: "1px solid rgba(74,159,232,0.3)",
              }}
            >
              <Eye size={22} strokeWidth={1.75} style={{ color: "#4a9fe8" }} />
            </div>
            <p
              className="text-xs font-bold uppercase tracking-[0.15em] mb-4"
              style={{ color: "#4a9fe8" }}
            >
              Our Vision
            </p>
            <p className="text-xl md:text-2xl font-bold text-white leading-relaxed">
              To become one of Africa's most impactful groups — powering industries
              and shaping the future of the continent through innovation,
              infrastructure, and capital.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}