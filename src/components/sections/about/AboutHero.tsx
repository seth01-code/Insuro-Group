export default function AboutHero() {
  return (
    <section
      className="relative pt-40 pb-24 overflow-hidden"
      style={{ background: "linear-gradient(135deg, #081240 0%, #0D1F5C 60%, #1A3A8F 100%)" }}
    >
      {/* Dot grid */}
      <div
        className="absolute inset-0 pointer-events-none opacity-20"
        style={{
          backgroundImage: "radial-gradient(rgba(74,159,232,0.4) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />

      {/* Glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: "radial-gradient(ellipse at 60% 40%, rgba(74,159,232,0.15) 0%, transparent 60%)",
        }}
      />

      {/* Bottom fade */}
      <div
        className="absolute bottom-0 left-0 right-0 h-32 pointer-events-none"
        style={{ background: "linear-gradient(to top, #081240, transparent)" }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <div className="flex items-center gap-3 mb-6">
          <span className="w-8 h-px" style={{ background: "#4a9fe8" }} />
          <span className="text-xs font-bold uppercase tracking-[0.15em]" style={{ color: "#4a9fe8" }}>
            About Us
          </span>
        </div>

        <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-[1.05] max-w-4xl mb-6">
          We Build the
          <br />
          <span
            style={{
              background: "linear-gradient(90deg, #4A9FE8, #7DBFF0)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            Infrastructure Africa Needs.
          </span>
        </h1>

        <p
          className="text-lg md:text-xl max-w-2xl leading-relaxed"
          style={{ color: "rgba(255,255,255,0.6)" }}
        >
          Insuro Africa Group is a pan-African technology and infrastructure group
          focused on building and scaling businesses across key sectors critical
          to Africa's growth — from logistics to insurance, real estate to finance.
        </p>
      </div>
    </section>
  );
}