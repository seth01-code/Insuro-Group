import type { Metadata } from "next";
import { Shield } from "lucide-react";
import SubsidiaryPage from "@/components/sections/solutions/SubsidiaryPage";

export const metadata: Metadata = {
  title: "Insurance Infrastructure",
  description: "Building the infrastructure layer for insurance access and distribution across Africa.",
};

export default function InsurancePage() {
  return (
    <SubsidiaryPage
      number="05"
      name="Insurance Infrastructure"
      tagline="Building the future of insurance in Africa."
      desc="The infrastructure layer for insurance in Africa — enabling access, distribution, and innovation across the entire insurance ecosystem."
      longDesc="Insurance penetration in Africa remains critically low — less than 3% across most markets, compared to over 10% in developed economies. The problem isn't demand — it's access, distribution, and trust. Insuro Africa's Insurance Infrastructure division is building the layer that changes this. We work at the intersection of technology and insurance — building the platforms, partnerships, and distribution infrastructure that make insurance more accessible, more relevant, and more trusted across Africa. We serve both sides of the ecosystem: insurers looking to grow and innovate, and businesses and individuals who need better access to protection."
      slug="insurance"
      serves={["Insurance companies", "Businesses of all sizes", "Individuals & households", "Insurtech platforms", "Banks & financial institutions"]}
      offerings={[
        { title: "Insurance Advisory", desc: "Strategic advisory for insurance companies and insurtech platforms looking to grow, innovate, and navigate Africa's complex regulatory landscape." },
        { title: "Embedded Insurance Infrastructure", desc: "Technology infrastructure enabling businesses to embed insurance products directly into their platforms and customer journeys — making insurance seamless and contextual." },
        { title: "Distribution Platforms", desc: "Digital distribution platforms that connect insurers with customers through modern, mobile-first channels that work across Africa's diverse markets." },
        { title: "Insurer Partnerships", desc: "Strategic partnership facilitation between insurers, reinsurers, and distribution partners — creating new channels and product opportunities across the ecosystem." },
      ]}
      whyUs={[
        "Deep understanding of Africa's insurance regulatory landscape across multiple markets",
        "Technology-first approach that makes insurance distribution scalable and cost-effective",
        "Access to the Insuro Africa Group ecosystem for embedded insurance opportunities",
        "Relationships with leading insurers, reinsurers, and insurtech platforms across Africa",
        "Focus on building sustainable, long-term insurance infrastructure — not just point solutions",
      ]}
    />
  );
}