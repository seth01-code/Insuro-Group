"use client";
import { FaLinkedinIn, FaXTwitter } from "react-icons/fa6";

const team = [
  {
    initials: "IW",
    name: "Iroegbu Williams",
    role: "Founder & Group CEO",
    bio: "Visionary leader driving Insuro Africa Group's pan-African expansion strategy across logistics, technology, real estate, finance, and insurance.",
    gradient: "linear-gradient(135deg, #1A3A8F, #4A9FE8)",
  },
  {
    initials: "CI",
    name: "Chisom Ikenna",
    role: "Chief Operations Officer",
    bio: "Operations expert overseeing the day-to-day execution across all five subsidiaries, ensuring delivery speed and operational excellence.",
    gradient: "linear-gradient(135deg, #0D1F5C, #1A3A8F)",
  },
  {
    initials: "IS",
    name: "Ifeanyi Sanni",
    role: "Chief Technology Officer",
    bio: "Technology architect leading the digital infrastructure strategy across all business units — ensuring every subsidiary is built tech-first.",
    gradient: "linear-gradient(135deg, #4A9FE8, #7DBFF0)",
  },
  {
    initials: "FA",
    name: "Fatima Abubakar",
    role: "Chief Financial Officer",
    bio: "Finance leader managing capital allocation, investor relations, and financial strategy across the group's growing portfolio of businesses.",
    gradient: "linear-gradient(135deg, #081240, #0D1F5C)",
  },
];

export default function TeamSection() {
  return (
    <section className="py-32" style={{ background: "var(--bg-primary)" }}>
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="flex items-center gap-3 mb-6">
          <span className="w-8 h-px" style={{ background: "#4a9fe8" }} />
          <span
            className="text-xs font-bold uppercase tracking-[0.15em]"
            style={{ color: "#4a9fe8" }}
          >
            Leadership
          </span>
        </div>

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <h2
            className="text-4xl md:text-5xl font-bold leading-[1.1]"
            style={{ color: "var(--text-primary)" }}
          >
            The People
            <br />
            <span
              style={{
                background: "linear-gradient(90deg, #1A3A8F, #4A9FE8)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Behind the Group.
            </span>
          </h2>
          <p
            className="text-sm max-w-sm leading-relaxed"
            style={{ color: "var(--text-secondary)" }}
          >
            A focused leadership team combining deep expertise in technology,
            operations, finance, and pan-African markets.
          </p>
        </div>

        {/* Team Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {team.map((member) => (
            <div
              key={member.name}
              className="group p-6 rounded-3xl transition-all duration-300 hover:-translate-y-2 flex flex-col"
              style={{
                background: "var(--bg-card)",
                border: "1px solid var(--border)",
                boxShadow: "var(--card-shadow)",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.borderColor =
                  "rgba(74,159,232,0.3)";
                (e.currentTarget as HTMLElement).style.boxShadow =
                  "0 16px 48px rgba(26,58,143,0.12)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.borderColor =
                  "var(--border)";
                (e.currentTarget as HTMLElement).style.boxShadow =
                  "var(--card-shadow)";
              }}
            >
              {/* Avatar */}
              <div className="mb-5">
                <div
                  className="w-16 h-16 rounded-2xl flex items-center justify-center text-white text-xl font-bold transition-all duration-300 group-hover:scale-105 group-hover:shadow-lg"
                  style={{
                    background: member.gradient,
                    boxShadow: "0 4px 16px rgba(26,58,143,0.2)",
                  }}
                >
                  {member.initials}
                </div>
              </div>

              {/* Info */}
              <div className="flex-1">
                <h3
                  className="text-base font-bold mb-0.5"
                  style={{ color: "var(--text-primary)" }}
                >
                  {member.name}
                </h3>
                <p
                  className="text-xs font-semibold mb-4"
                  style={{ color: "#4a9fe8" }}
                >
                  {member.role}
                </p>
                <p
                  className="text-xs leading-relaxed"
                  style={{ color: "var(--text-muted)" }}
                >
                  {member.bio}
                </p>
              </div>

              {/* Social links */}
              {/* Social links */}
              <div
                className="flex items-center gap-3 mt-6 pt-5"
                style={{ borderTop: "1px solid var(--border)" }}
              >
                <button
                  className="w-8 h-8 rounded-lg flex items-center justify-center transition-all duration-200 hover:scale-110"
                  style={{
                    background: "rgba(74,159,232,0.08)",
                    border: "1px solid rgba(74,159,232,0.15)",
                    color: "#4a9fe8",
                  }}
                  aria-label="LinkedIn"
                >
                  <FaLinkedinIn size={13} />
                </button>
                <button
                  className="w-8 h-8 rounded-lg flex items-center justify-center transition-all duration-200 hover:scale-110"
                  style={{
                    background: "rgba(74,159,232,0.08)",
                    border: "1px solid rgba(74,159,232,0.15)",
                    color: "#4a9fe8",
                  }}
                  aria-label="X / Twitter"
                >
                  <FaXTwitter size={13} />
                </button>
                <span
                  className="text-xs ml-auto"
                  style={{ color: "var(--text-muted)" }}
                >
                  Lagos, NG
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom note */}
        <div
          className="mt-12 p-6 rounded-2xl text-center"
          style={{
            background: "var(--bg-card)",
            border: "1px solid var(--border)",
          }}
        >
          <p className="text-sm" style={{ color: "var(--text-muted)" }}>
            We're building a world-class team across Africa.{" "}
            <a
              href="/contact"
              className="font-semibold hover:underline transition-all"
              style={{ color: "#4a9fe8" }}
            >
              View open roles →
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}
