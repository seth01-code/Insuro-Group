import type { Metadata } from "next";
import { TrendingUp } from "lucide-react";
import SubsidiaryPage from "@/components/sections/solutions/SubsidiaryPage";

export const metadata: Metadata = {
  title: "Financial Services",
  description: "Capital solutions and financial advisory for businesses and institutions across Africa.",
};

export default function FinancialServicesPage() {
  return (
    <SubsidiaryPage
      number="04"
      name="Financial Services"
      tagline="Unlocking capital for Africa's growth."
      desc="Financial advisory and capital solutions across debt and equity markets, supporting businesses, governments, and institutions in raising and structuring capital."
      longDesc="Access to capital remains one of the most significant barriers to growth for African businesses and governments. Whether it's a startup raising its first institutional round, an SME seeking growth financing, or a government agency structuring a project finance deal — the gap between the need for capital and access to it is enormous. Insuro Africa's Financial Services division bridges this gap. We provide expert financial advisory and capital solutions across debt and equity markets — connecting businesses and institutions with the right capital, structured the right way, at the right time."
      slug="financial-services"
      serves={["Startups and SMEs", "Corporates", "Financial institutions", "Governments & agencies", "Project developers"]}
      offerings={[
        { title: "Capital Raising (Debt & Equity)", desc: "End-to-end support for businesses and institutions raising capital — from investor identification and pitch preparation to deal structuring and closing." },
        { title: "M&A Advisory", desc: "Strategic mergers and acquisitions advisory for businesses looking to grow through acquisition, merge with strategic partners, or exit their investments." },
        { title: "Project Finance", desc: "Specialist project finance advisory for large infrastructure, real estate, and development projects requiring complex multi-party capital structures." },
        { title: "Structured Finance & Loan Syndication", desc: "Design and execution of structured finance solutions and loan syndication arrangements for complex financing requirements across sectors." },
      ]}
      whyUs={[
        "Deep relationships with investors, lenders, and financial institutions across Africa and globally",
        "Sector expertise spanning logistics, technology, real estate, and insurance",
        "End-to-end advisory capability from strategy through to deal execution and closing",
        "Transparent, aligned fee structures that ensure our interests match yours",
        "Access to the full Insuro Africa Group ecosystem for cross-sector deal opportunities",
      ]}
    />
  );
}