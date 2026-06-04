import type { Metadata } from "next";
import { Cpu } from "lucide-react";
import SubsidiaryPage from "@/components/sections/solutions/SubsidiaryPage";

export const metadata: Metadata = {
  title: "Technology & Digital Infrastructure",
  description: "Scalable technology platforms and digital infrastructure for Africa's digital economy.",
};

export default function TechnologyPage() {
  return (
    <SubsidiaryPage
      number="02"
      name="Technology & Digital Infrastructure"
      tagline="Building the infrastructure for Africa's digital economy."
      desc="Scalable technology platforms and digital infrastructure that enable businesses to operate, scale, and transact seamlessly in a digital-first economy."
      longDesc="Africa's digital economy is growing at an unprecedented rate — but most businesses are still operating on fragmented, outdated, or inadequate technology infrastructure. Insuro Africa's Technology division builds and deploys the platforms, APIs, and digital tools that power the next generation of African businesses. From payment infrastructure that works across Nigeria's complex financial landscape, to enterprise software that helps businesses manage operations at scale — we build technology that is reliable, scalable, and built for the African context."
      slug="technology"
      serves={["Startups and SMEs", "Enterprises", "Financial institutions", "Digital platforms", "Government agencies"]}
      offerings={[
        { title: "Payment Infrastructure & APIs", desc: "Robust payment processing infrastructure and developer-friendly APIs that enable businesses to collect, send, and manage money seamlessly." },
        { title: "Business Management Tools", desc: "End-to-end business management software covering inventory, HR, finance, and operations — built for African SMEs and enterprises." },
        { title: "Enterprise Software Solutions", desc: "Custom enterprise software development and deployment for large organizations with complex operational needs." },
        { title: "Platform Development & Integrations", desc: "Full-stack platform development and third-party integrations that connect your business systems into one unified, powerful ecosystem." },
      ]}
      whyUs={[
        "Built specifically for African markets — we understand the infrastructure, regulatory, and user challenges",
        "Scalable architecture that grows with your business from startup to enterprise",
        "Full-stack capability covering design, development, deployment, and ongoing support",
        "Deep integration expertise across payments, logistics, insurance, and real estate systems",
        "Technology that connects across the Insuro Africa Group ecosystem for maximum synergy",
      ]}
    />
  );
}