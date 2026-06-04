import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

const solutions = [
  { name: "Logistics", slug: "logistics" },
  { name: "Technology", slug: "technology" },
  { name: "Real Estate", slug: "real-estate" },
  { name: "Financial Services", slug: "financial-services" },
  { name: "Insurance", slug: "insurance" },
];

export default function Footer() {
  return (
    <footer style={{ background: "var(--bg-secondary)", borderTop: "1px solid var(--border)" }}>
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">

          {/* Brand col */}
          <div className="md:col-span-2">
            <Image
              src="/images/logo.png"
              alt="Insuro Africa Group"
              width={120}
              height={34}
              className="h-12 w-auto object-contain mb-5"
            />
            <p className="text-sm leading-relaxed max-w-xs mb-6" style={{ color: "var(--text-muted)" }}>
              Building and scaling technology-driven businesses across Africa's most
              critical sectors — logistics, technology, real estate, finance, and insurance.
            </p>
            <p className="text-xs font-semibold" style={{ color: "var(--text-muted)" }}>
              Lagos, Nigeria · Pan-African
            </p>
          </div>

          {/* Solutions */}
          <div>
            <p
              className="text-[10px] font-bold uppercase tracking-[0.15em] mb-5"
              style={{ color: "#4a9fe8" }}
            >
              Solutions
            </p>
            <div className="flex flex-col gap-3">
              {solutions.map((s) => (
                <Link
                  key={s.slug}
                  href={`/solutions/${s.slug}`}
                  className="text-sm transition-colors hover:text-sky flex items-center gap-1 group"
                  style={{ color: "var(--text-secondary)" }}
                >
                  {s.name}
                  <ArrowUpRight size={11} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                </Link>
              ))}
            </div>
          </div>

          {/* Company */}
          <div>
            <p
              className="text-[10px] font-bold uppercase tracking-[0.15em] mb-5"
              style={{ color: "#4a9fe8" }}
            >
              Company
            </p>
            <div className="flex flex-col gap-3">
              {[
                { label: "About Us", href: "/about" },
                { label: "Contact", href: "/contact" },
              ].map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="text-sm transition-colors hover:text-sky flex items-center gap-1 group"
                  style={{ color: "var(--text-secondary)" }}
                >
                  {item.label}
                  <ArrowUpRight size={11} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div
          className="flex flex-col md:flex-row items-center justify-between gap-4 pt-8"
          style={{ borderTop: "1px solid var(--border)" }}
        >
          <p className="text-xs" style={{ color: "var(--text-muted)" }}>
            © {new Date().getFullYear()} Insuro Africa Group. All rights reserved.
          </p>
          <p className="text-xs" style={{ color: "var(--text-muted)" }}>
            Nigeria-first. Africa-always.
          </p>
        </div>
      </div>
    </footer>
  );
}