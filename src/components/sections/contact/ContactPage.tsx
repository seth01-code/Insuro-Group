"use client";

import { useState } from "react";
import { ArrowUpRight, Mail, MapPin, Phone, CheckCircle } from "lucide-react";
import { FaLinkedinIn, FaXTwitter } from "react-icons/fa6";
import { div, section } from "framer-motion/client";

const contactInfo = [
  {
    icon: MapPin,
    label: "Headquarters",
    value: "4th Avenue Setraco Gwarimpa, FCT Abuja, Nigeria",
    sub: "Pan-African Operations",
  },
  {
    icon: Mail,
    label: "Email Us",
    value: "insuroafricagroup@gmail.com",
    sub: "We respond within 24 hours",
  },
  {
    icon: Phone,
    label: "Call Us",
    value: "+2347059859392",
    sub: "Mon – Fri, 9am – 6pm WAT",
  },
];

const interests = [
  "Warehousing & Logistics",
  "Technology & Digital Infrastructure",
  "Real Estate",
  "Financial Services",
  "Insurance Infrastructure",
  "Investment / Partnership",
  "General Inquiry",
];

export default function ContactPage() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    company: "",
    interest: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1500));
    setLoading(false);
    setSubmitted(true);
  };

  return (
    <>
      {/* Hero */}
      <section
        className="relative pt-40 pb-24 overflow-hidden"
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
            background: "radial-gradient(ellipse at 60% 40%, rgba(74,159,232,0.15) 0%, transparent 60%)",
          }}
        />
        <div
          className="absolute bottom-0 left-0 right-0 h-32 pointer-events-none"
          style={{ background: "linear-gradient(to top, #081240, transparent)" }}
        />

        <div className="relative z-10 max-w-7xl mx-auto px-6">
          <div className="flex items-center gap-3 mb-6">
            <span className="w-8 h-px" style={{ background: "#4a9fe8" }} />
            <span className="text-xs font-bold uppercase tracking-[0.15em]" style={{ color: "#4a9fe8" }}>
              Contact Us
            </span>
          </div>
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-[1.05] max-w-3xl mb-6">
            Let's Build
            <br />
            <span
              style={{
                background: "linear-gradient(90deg, #4A9FE8, #7DBFF0)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Something Great.
            </span>
          </h1>
          <p className="text-lg max-w-xl leading-relaxed" style={{ color: "rgba(255,255,255,0.6)" }}>
            Whether you're an investor, a business looking to scale, or a partner
            ready to build across Africa — we want to hear from you.
          </p>
        </div>
      </section>

      {/* Main content */}
      <section className="py-24" style={{ background: "#081240" }}>
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-5 gap-12">

            {/* Left — contact info */}
            <div className="lg:col-span-2 flex flex-col gap-6">

              {/* Info cards */}
              {contactInfo.map((info) => {
                const Icon = info.icon;
                return (
                  <div
                    key={info.label}
                    className="flex items-start gap-4 p-6 rounded-2xl"
                    style={{
                      background: "rgba(255,255,255,0.04)",
                      border: "1px solid rgba(255,255,255,0.08)",
                    }}
                  >
                    <div
                      className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                      style={{
                        background: "linear-gradient(135deg, rgba(26,58,143,0.4), rgba(74,159,232,0.3))",
                        border: "1px solid rgba(74,159,232,0.3)",
                      }}
                    >
                      <Icon size={17} strokeWidth={1.75} style={{ color: "#4a9fe8" }} />
                    </div>
                    <div>
                      <p className="text-xs font-bold uppercase tracking-[0.12em] mb-1" style={{ color: "rgba(255,255,255,0.35)" }}>
                        {info.label}
                      </p>
                      <p className="text-sm font-semibold text-white mb-0.5">{info.value}</p>
                      <p className="text-xs" style={{ color: "rgba(255,255,255,0.4)" }}>{info.sub}</p>
                    </div>
                  </div>
                );
              })}

              {/* Social */}
              <div
                className="p-6 rounded-2xl"
                style={{
                  background: "rgba(255,255,255,0.04)",
                  border: "1px solid rgba(255,255,255,0.08)",
                }}
              >
                <p className="text-xs font-bold uppercase tracking-[0.12em] mb-4" style={{ color: "rgba(255,255,255,0.35)" }}>
                  Follow Us
                </p>
                <div className="flex items-center gap-3">
                  <a
                    href="#"
                    className="w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-200 hover:scale-110"
                    style={{
                      background: "rgba(74,159,232,0.1)",
                      border: "1px solid rgba(74,159,232,0.2)",
                      color: "#4a9fe8",
                    }}
                  >
                    <FaLinkedinIn size={15} />
                  </a>
                  <a
                    href="#"
                    className="w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-200 hover:scale-110"
                    style={{
                      background: "rgba(74,159,232,0.1)",
                      border: "1px solid rgba(74,159,232,0.2)",
                      color: "#4a9fe8",
                    }}
                  >
                    <FaXTwitter size={15} />
                  </a>
                </div>
              </div>

              {/* Note */}
              <div
                className="p-6 rounded-2xl"
                style={{
                  background: "linear-gradient(135deg, rgba(26,58,143,0.2), rgba(74,159,232,0.1))",
                  border: "1px solid rgba(74,159,232,0.2)",
                }}
              >
                <p className="text-sm font-semibold text-white mb-2">Nigeria-first. Africa-always.</p>
                <p className="text-xs leading-relaxed" style={{ color: "rgba(255,255,255,0.5)" }}>
                  We are headquartered in Lagos with an active pan-African expansion
                  strategy. Wherever you are on the continent, we're building for you.
                </p>
              </div>
            </div>

            {/* Right — form */}
            <div className="lg:col-span-3">
              <div
                className="p-8 md:p-10 rounded-3xl"
                style={{
                  background: "rgba(255,255,255,0.04)",
                  border: "1px solid rgba(255,255,255,0.08)",
                }}
              >
                {submitted ? (
                  <div className="flex flex-col items-center justify-center py-16 text-center">
                    <div
                      className="w-16 h-16 rounded-full flex items-center justify-center mb-6"
                      style={{
                        background: "linear-gradient(135deg, rgba(26,58,143,0.3), rgba(74,159,232,0.2))",
                        border: "1px solid rgba(74,159,232,0.3)",
                      }}
                    >
                      <CheckCircle size={32} strokeWidth={1.5} style={{ color: "#4a9fe8" }} />
                    </div>
                    <h3 className="text-2xl font-bold text-white mb-3">Message Received!</h3>
                    <p className="text-sm leading-relaxed max-w-sm" style={{ color: "rgba(255,255,255,0.5)" }}>
                      Thank you for reaching out. A member of our team will get back
                      to you within 24 hours.
                    </p>
                    <button
                      onClick={() => { setSubmitted(false); setFormData({ firstName: "", lastName: "", email: "", company: "", interest: "", message: "" }); }}
                      className="mt-8 text-sm font-semibold transition-all hover:opacity-80"
                      style={{ color: "#4a9fe8" }}
                    >
                      Send another message
                    </button>
                  </div>
                ) : (
                  <>
                    <div className="mb-8">
                      <h2 className="text-2xl font-bold text-white mb-2">Send us a message</h2>
                      <p className="text-sm" style={{ color: "rgba(255,255,255,0.4)" }}>
                        Fill in the form below and we'll get back to you shortly.
                      </p>
                    </div>

                    <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                      {/* Name row */}
                      <div className="grid sm:grid-cols-2 gap-5">
                        {[
                          { name: "firstName", label: "First Name", placeholder: "John" },
                          { name: "lastName", label: "Last Name", placeholder: "Doe" },
                        ].map((field) => (
                          <div key={field.name}>
                            <label className="block text-xs font-semibold mb-2" style={{ color: "rgba(255,255,255,0.5)" }}>
                              {field.label}
                            </label>
                            <input
                              type="text"
                              name={field.name}
                              value={formData[field.name as keyof typeof formData]}
                              onChange={handleChange}
                              placeholder={field.placeholder}
                              required
                              className="w-full px-4 py-3 rounded-xl text-sm text-white outline-none transition-all duration-200"
                              style={{
                                background: "rgba(255,255,255,0.06)",
                                border: "1px solid rgba(255,255,255,0.1)",
                              }}
                              onFocus={(e) => { e.target.style.borderColor = "rgba(74,159,232,0.5)"; e.target.style.background = "rgba(74,159,232,0.05)"; }}
                              onBlur={(e) => { e.target.style.borderColor = "rgba(255,255,255,0.1)"; e.target.style.background = "rgba(255,255,255,0.06)"; }}
                            />
                          </div>
                        ))}
                      </div>

                      {/* Email */}
                      <div>
                        <label className="block text-xs font-semibold mb-2" style={{ color: "rgba(255,255,255,0.5)" }}>
                          Email Address
                        </label>
                        <input
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          placeholder="john@company.com"
                          required
                          className="w-full px-4 py-3 rounded-xl text-sm text-white outline-none transition-all duration-200"
                          style={{
                            background: "rgba(255,255,255,0.06)",
                            border: "1px solid rgba(255,255,255,0.1)",
                          }}
                          onFocus={(e) => { e.target.style.borderColor = "rgba(74,159,232,0.5)"; e.target.style.background = "rgba(74,159,232,0.05)"; }}
                          onBlur={(e) => { e.target.style.borderColor = "rgba(255,255,255,0.1)"; e.target.style.background = "rgba(255,255,255,0.06)"; }}
                        />
                      </div>

                      {/* Company */}
                      <div>
                        <label className="block text-xs font-semibold mb-2" style={{ color: "rgba(255,255,255,0.5)" }}>
                          Company / Organization <span style={{ color: "rgba(255,255,255,0.25)" }}>(optional)</span>
                        </label>
                        <input
                          type="text"
                          name="company"
                          value={formData.company}
                          onChange={handleChange}
                          placeholder="Your company name"
                          className="w-full px-4 py-3 rounded-xl text-sm text-white outline-none transition-all duration-200"
                          style={{
                            background: "rgba(255,255,255,0.06)",
                            border: "1px solid rgba(255,255,255,0.1)",
                          }}
                          onFocus={(e) => { e.target.style.borderColor = "rgba(74,159,232,0.5)"; e.target.style.background = "rgba(74,159,232,0.05)"; }}
                          onBlur={(e) => { e.target.style.borderColor = "rgba(255,255,255,0.1)"; e.target.style.background = "rgba(255,255,255,0.06)"; }}
                        />
                      </div>

                      {/* Interest */}
                      <div>
                        <label className="block text-xs font-semibold mb-2" style={{ color: "rgba(255,255,255,0.5)" }}>
                          I'm interested in
                        </label>
                        <select
                          name="interest"
                          value={formData.interest}
                          onChange={handleChange}
                          required
                          className="w-full px-4 py-3 rounded-xl text-sm text-white outline-none transition-all duration-200 cursor-pointer"
                          style={{
                            background: "rgba(255,255,255,0.06)",
                            border: "1px solid rgba(255,255,255,0.1)",
                          }}
                          onFocus={(e) => { e.target.style.borderColor = "rgba(74,159,232,0.5)"; }}
                          onBlur={(e) => { e.target.style.borderColor = "rgba(255,255,255,0.1)"; }}
                        >
                          <option value="" style={{ background: "#0D1F5C" }}>Select an area of interest</option>
                          {interests.map((i) => (
                            <option key={i} value={i} style={{ background: "#0D1F5C" }}>{i}</option>
                          ))}
                        </select>
                      </div>

                      {/* Message */}
                      <div>
                        <label className="block text-xs font-semibold mb-2" style={{ color: "rgba(255,255,255,0.5)" }}>
                          Your Message
                        </label>
                        <textarea
                          name="message"
                          value={formData.message}
                          onChange={handleChange}
                          placeholder="Tell us about your project, business, or how we can help..."
                          required
                          rows={5}
                          className="w-full px-4 py-3 rounded-xl text-sm text-white outline-none transition-all duration-200 resize-none"
                          style={{
                            background: "rgba(255,255,255,0.06)",
                            border: "1px solid rgba(255,255,255,0.1)",
                          }}
                          onFocus={(e) => { e.target.style.borderColor = "rgba(74,159,232,0.5)"; e.target.style.background = "rgba(74,159,232,0.05)"; }}
                          onBlur={(e) => { e.target.style.borderColor = "rgba(255,255,255,0.1)"; e.target.style.background = "rgba(255,255,255,0.06)"; }}
                        />
                      </div>

                      {/* Submit */}
                      <button
                        type="submit"
                        disabled={loading}
                        className="flex items-center justify-center gap-2 w-full py-4 rounded-xl text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl disabled:opacity-70 disabled:cursor-not-allowed group"
                        style={{
                          background: "linear-gradient(135deg, #1A3A8F 0%, #4A9FE8 100%)",
                          boxShadow: "0 4px 24px rgba(74,159,232,0.25)",
                        }}
                      >
                        {loading ? (
                          <>
                            <div
                              className="w-4 h-4 rounded-full border-2 border-white/30 border-t-white animate-spin"
                            />
                            Sending...
                          </>
                        ) : (
                          <>
                            Send Message
                            <ArrowUpRight size={15} strokeWidth={2.5} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                          </>
                        )}
                      </button>
                    </form>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}