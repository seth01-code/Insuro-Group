import type { Metadata } from "next";
import { Building2 } from "lucide-react";
import SubsidiaryPage from "@/components/sections/solutions/SubsidiaryPage";

export const metadata: Metadata = {
  title: "Real Estate",
  description: "Smart residential and commercial real estate developments across Africa.",
};

export default function RealEstatePage() {
  return (
    <SubsidiaryPage
      number="03"
      name="Real Estate"
      tagline="Designing the future of living and working in Africa."
      desc="Modern residential and commercial real estate projects that combine smart technology, premium design, and long-term investment value."
      longDesc="Africa's real estate sector represents one of the most significant investment opportunities on the continent — driven by rapid urbanization, a growing middle class, and chronic undersupply of quality residential and commercial space. Insuro Africa's Real Estate division develops premium, technology-enabled properties that meet the demands of modern living and working in Africa. We don't just build structures — we build environments designed for long-term value, smart functionality, and investment returns. Every project is developed with a clear focus on quality, sustainability, and the evolving needs of Africa's urban population."
      slug="real-estate"
      serves={["High-net-worth individuals", "Middle to upper-income homeowners", "Corporates & businesses", "Real estate investors", "Institutional investors"]}
      offerings={[
        { title: "Residential Developments", desc: "Premium residential properties designed for modern African living — from apartments to gated estate developments in prime locations." },
        { title: "Commercial Spaces", desc: "Grade-A commercial office and retail spaces built to international standards for businesses that demand the best environments for their teams." },
        { title: "Smart & Tech-Enabled Buildings", desc: "Properties integrated with smart home and building management technology — from automated security to energy management systems." },
        { title: "Property Investment Opportunities", desc: "Structured real estate investment products giving investors access to premium property assets with transparent returns and professional management." },
      ]}
      whyUs={[
        "Premium design standards that rival the best developments across Africa",
        "Smart technology integration built into every development from the ground up",
        "Transparent investment structures with clear returns and professional asset management",
        "Deep understanding of Nigerian and pan-African real estate markets",
        "End-to-end development capability from land acquisition to property management",
      ]}
    />
  );
}