"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { useTheme } from "next-themes";
import {
  Menu, X, Sun, Moon, ChevronDown, ArrowUpRight,
  Truck, Cpu, Building2, TrendingUp, Shield,
} from "lucide-react";

const solutions = [
  { name: "Warehousing & Logistics", slug: "logistics", desc: "End-to-end freight & supply chain", icon: Truck },
  { name: "Technology & Digital Infrastructure", slug: "technology", desc: "Platforms powering Africa's digital economy", icon: Cpu },
  { name: "Real Estate", slug: "real-estate", desc: "Smart residential & commercial spaces", icon: Building2 },
  { name: "Financial Services", slug: "financial-services", desc: "Capital solutions & advisory", icon: TrendingUp },
  { name: "Insurance Infrastructure", slug: "insurance", desc: "Insurance access & distribution", icon: Shield },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [solutionsOpen, setSolutionsOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const { theme, setTheme } = useTheme();

  useEffect(() => {
    setMounted(true);
    const handleScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const onHero = !scrolled;

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled ? "py-2" : "py-4"
        }`}
      >
        <div className="max-w-7xl mx-auto px-5">
          <div
            className={`flex items-center justify-between px-5 transition-all duration-500 ${
              scrolled ? "py-2.5 rounded-2xl shadow-2xl" : "py-3.5 rounded-2xl"
            }`}
            style={{
              background: scrolled
                ? theme === "dark"
                  ? "rgba(8,14,31,0.90)"
                  : "rgba(255,255,255,0.90)"
                : "rgba(255,255,255,0.07)",
              backdropFilter: "blur(20px)",
              WebkitBackdropFilter: "blur(20px)",
              border: scrolled
                ? "1px solid var(--border)"
                : "1px solid rgba(255,255,255,0.15)",
            }}
          >
            {/* Logo */}
            <Link href="/" className="flex items-center flex-shrink-0">
              <Image
                src="/images/logo.png"
                alt="Insuro Africa Group"
                width={300}
                height={54}
                className="h-12 w-auto object-contain transition-all duration-500"
                style={{
                  filter: onHero ? "brightness(0) invert(1)" : "none",
                }}
              />
            </Link>

            {/* Desktop Nav */}
            <div className="hidden lg:flex items-center gap-1">
              {[{ label: "Home", href: "/" }, { label: "About", href: "/about" }].map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200"
                  style={{
                    color: onHero ? "rgba(255,255,255,0.85)" : "var(--text-primary)",
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLElement).style.color = "#4a9fe8";
                    (e.currentTarget as HTMLElement).style.background = onHero
                      ? "rgba(255,255,255,0.08)"
                      : "rgba(74,159,232,0.08)";
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLElement).style.color = onHero
                      ? "rgba(255,255,255,0.85)"
                      : "var(--text-primary)";
                    (e.currentTarget as HTMLElement).style.background = "transparent";
                  }}
                >
                  {item.label}
                </Link>
              ))}

              {/* Solutions Dropdown */}
              <div
                className="relative"
                onMouseEnter={() => setSolutionsOpen(true)}
                onMouseLeave={() => setSolutionsOpen(false)}
              >
                <button
                  className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200"
                  style={{
                    color: solutionsOpen
                      ? "#4a9fe8"
                      : onHero
                      ? "rgba(255,255,255,0.85)"
                      : "var(--text-primary)",
                    background: solutionsOpen
                      ? onHero
                        ? "rgba(255,255,255,0.08)"
                        : "rgba(74,159,232,0.08)"
                      : "transparent",
                  }}
                >
                  Solutions
                  <ChevronDown
                    size={13}
                    strokeWidth={2.5}
                    className={`transition-transform duration-300 ${solutionsOpen ? "rotate-180" : ""}`}
                  />
                </button>

                {/* Mega Dropdown */}
                <div
                  className={`absolute top-full left-1/2 -translate-x-1/2 mt-3 w-[460px] rounded-2xl overflow-hidden transition-all duration-300 ${
                    solutionsOpen
                      ? "opacity-100 translate-y-0 pointer-events-auto"
                      : "opacity-0 -translate-y-2 pointer-events-none"
                  }`}
                  style={{
                    background: "var(--bg-card)",
                    border: "1px solid var(--border)",
                    boxShadow: "0 24px 64px rgba(0,0,0,0.14), 0 4px 16px rgba(0,0,0,0.06)",
                  }}
                >
                  {/* Header */}
                  <div
                    className="px-5 py-4"
                    style={{
                      background: "linear-gradient(135deg, rgba(26,58,143,0.04), rgba(74,159,232,0.04))",
                      borderBottom: "1px solid var(--border)",
                    }}
                  >
                    <p className="text-[10px] font-bold uppercase tracking-[0.15em] text-sky">
                      Our Businesses
                    </p>
                    <p className="text-xs mt-0.5" style={{ color: "var(--text-muted)" }}>
                      Five subsidiaries. One unified group.
                    </p>
                  </div>

                  {/* Items */}
                  <div className="p-2">
                    {solutions.map((s) => {
                      const Icon = s.icon;
                      return (
                        <Link
                          key={s.slug}
                          href={`/solutions/${s.slug}`}
                          className="flex items-center gap-3.5 px-3 py-3 rounded-xl group transition-all duration-150"
                          style={{ color: "var(--text-primary)" }}
                          onMouseEnter={(e) => {
                            (e.currentTarget as HTMLElement).style.background = "rgba(74,159,232,0.05)";
                          }}
                          onMouseLeave={(e) => {
                            (e.currentTarget as HTMLElement).style.background = "transparent";
                          }}
                        >
                          <div
                            className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 transition-all duration-200 group-hover:scale-105"
                            style={{
                              background: "linear-gradient(135deg, rgba(26,58,143,0.08), rgba(74,159,232,0.12))",
                              border: "1px solid rgba(74,159,232,0.2)",
                            }}
                          >
                            <Icon size={15} strokeWidth={1.75} className="text-sky" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <p
                              className="text-sm font-semibold group-hover:text-sky transition-colors duration-150"
                              style={{ color: "var(--text-primary)" }}
                            >
                              {s.name}
                            </p>
                            <p className="text-xs mt-0.5" style={{ color: "var(--text-muted)" }}>
                              {s.desc}
                            </p>
                          </div>
                          <ArrowUpRight
                            size={14}
                            className="text-sky opacity-0 group-hover:opacity-100 -translate-x-1 group-hover:translate-x-0 transition-all duration-200 flex-shrink-0"
                          />
                        </Link>
                      );
                    })}
                  </div>

                  {/* Footer */}
                  <div
                    className="px-5 py-3.5 flex items-center justify-between"
                    style={{ borderTop: "1px solid var(--border)" }}
                  >
                    <p className="text-xs" style={{ color: "var(--text-muted)" }}>
                      Nigeria-first. Africa-always.
                    </p>
                    <Link
                      href="/solutions"
                      className="flex items-center gap-1.5 text-xs font-semibold text-sky hover:gap-2.5 transition-all duration-200"
                    >
                      View all <ArrowUpRight size={11} />
                    </Link>
                  </div>
                </div>
              </div>

              <Link
                href="/contact"
                className="px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200"
                style={{ color: onHero ? "rgba(255,255,255,0.85)" : "var(--text-primary)" }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.color = "#4a9fe8";
                  (e.currentTarget as HTMLElement).style.background = onHero
                    ? "rgba(255,255,255,0.08)"
                    : "rgba(74,159,232,0.08)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.color = onHero
                    ? "rgba(255,255,255,0.85)"
                    : "var(--text-primary)";
                  (e.currentTarget as HTMLElement).style.background = "transparent";
                }}
              >
                Contact
              </Link>
            </div>

            {/* Right Actions */}
            <div className="hidden lg:flex items-center gap-3">
              {mounted && (
                <button
                  onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
                  className="w-9 h-9 flex items-center justify-center rounded-xl transition-all duration-200 hover:scale-110"
                  style={{
                    color: onHero ? "rgba(255,255,255,0.7)" : "var(--text-muted)",
                    border: onHero ? "1px solid rgba(255,255,255,0.2)" : "1px solid var(--border)",
                    background: onHero ? "rgba(255,255,255,0.08)" : "var(--bg-card)",
                  }}
                >
                  {theme === "dark"
                    ? <Sun size={15} strokeWidth={1.75} />
                    : <Moon size={15} strokeWidth={1.75} />}
                </button>
              )}

              <Link
                href="/contact"
                className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 group"
                style={{
                  background: "linear-gradient(135deg, #1A3A8F 0%, #4A9FE8 100%)",
                  boxShadow: onHero
                    ? "0 4px 20px rgba(74,159,232,0.35)"
                    : "0 4px 20px rgba(26,58,143,0.25)",
                }}
              >
                Get in Touch
                <ArrowUpRight
                  size={14}
                  strokeWidth={2.5}
                  className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200"
                />
              </Link>
            </div>

            {/* Mobile Controls */}
            <div className="flex lg:hidden items-center gap-2">
              {mounted && (
                <button
                  onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
                  className="w-9 h-9 flex items-center justify-center rounded-xl"
                  style={{
                    color: onHero ? "rgba(255,255,255,0.7)" : "var(--text-muted)",
                    border: onHero ? "1px solid rgba(255,255,255,0.2)" : "1px solid var(--border)",
                    background: onHero ? "rgba(255,255,255,0.08)" : "var(--bg-card)",
                  }}
                >
                  {theme === "dark"
                    ? <Sun size={15} strokeWidth={1.75} />
                    : <Moon size={15} strokeWidth={1.75} />}
                </button>
              )}
              <button
                onClick={() => setMobileOpen(!mobileOpen)}
                className="w-9 h-9 flex items-center justify-center rounded-xl transition-all"
                style={{
                  color: onHero ? "white" : "var(--text-primary)",
                  border: onHero ? "1px solid rgba(255,255,255,0.2)" : "1px solid var(--border)",
                  background: onHero ? "rgba(255,255,255,0.08)" : "var(--bg-card)",
                }}
              >
                {mobileOpen
                  ? <X size={18} strokeWidth={1.75} />
                  : <Menu size={18} strokeWidth={1.75} />}
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Overlay */}
      <div
        className={`fixed inset-0 z-40 lg:hidden transition-all duration-300 ${
          mobileOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
        style={{ background: "rgba(0,0,0,0.55)", backdropFilter: "blur(6px)" }}
        onClick={() => setMobileOpen(false)}
      />

      {/* Mobile Drawer */}
      <div
        className={`fixed top-0 right-0 h-full w-[300px] z-50 lg:hidden transition-transform duration-300 ease-out overflow-y-auto ${
          mobileOpen ? "translate-x-0" : "translate-x-full"
        }`}
        style={{ background: "var(--bg-card)", borderLeft: "1px solid var(--border)" }}
      >
        <div
          className="flex items-center justify-between px-6 py-5"
          style={{ borderBottom: "1px solid var(--border)" }}
        >
          <Image
            src="/images/logo.png"
            alt="Insuro Africa Group"
            width={100}
            height={28}
            className="h-7 w-auto object-contain"
          />
          <button
            onClick={() => setMobileOpen(false)}
            className="w-8 h-8 flex items-center justify-center rounded-lg"
            style={{ color: "var(--text-muted)", background: "var(--bg-primary)" }}
          >
            <X size={16} strokeWidth={1.75} />
          </button>
        </div>

        <div className="px-4 py-6 flex flex-col gap-1">
          {[
            { label: "Home", href: "/" },
            { label: "About Us", href: "/about" },
            { label: "Contact", href: "/contact" },
          ].map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className="px-4 py-3 rounded-xl text-sm font-medium transition-all hover:bg-sky/8 hover:text-sky"
              style={{ color: "var(--text-primary)" }}
            >
              {item.label}
            </Link>
          ))}

          <div className="mt-5 mb-2 px-4">
            <p
              className="text-[10px] font-bold uppercase tracking-[0.15em]"
              style={{ color: "var(--text-muted)" }}
            >
              Our Businesses
            </p>
          </div>

          {solutions.map((s) => {
            const Icon = s.icon;
            return (
              <Link
                key={s.slug}
                href={`/solutions/${s.slug}`}
                onClick={() => setMobileOpen(false)}
                className="flex items-center gap-3 px-4 py-3 rounded-xl transition-all hover:bg-sky/8 group"
              >
                <div
                  className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
                  style={{
                    background: "linear-gradient(135deg, rgba(26,58,143,0.08), rgba(74,159,232,0.12))",
                    border: "1px solid rgba(74,159,232,0.2)",
                  }}
                >
                  <Icon size={14} strokeWidth={1.75} className="text-sky" />
                </div>
                <div>
                  <p
                    className="text-sm font-medium group-hover:text-sky transition-colors"
                    style={{ color: "var(--text-primary)" }}
                  >
                    {s.name.split(" ").slice(0, 2).join(" ")}
                  </p>
                  <p className="text-xs" style={{ color: "var(--text-muted)" }}>
                    {s.desc}
                  </p>
                </div>
              </Link>
            );
          })}

          <div className="mt-8 px-2">
            <Link
              href="/contact"
              onClick={() => setMobileOpen(false)}
              className="flex items-center justify-center gap-2 w-full py-3.5 rounded-xl text-sm font-semibold text-white transition-all hover:-translate-y-0.5"
              style={{ background: "linear-gradient(135deg, #1A3A8F 0%, #4A9FE8 100%)" }}
            >
              Get in Touch <ArrowUpRight size={14} strokeWidth={2.5} />
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}