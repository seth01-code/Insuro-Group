import type { Metadata } from "next";
import SolutionsHero from "@/components/sections/solutions/SolutionsHero";
import SolutionsOverview from "@/components/sections/solutions/SolutionsOverview";
import CTABanner from "@/components/sections/CTABanner";

export const metadata: Metadata = {
  title: "Solutions",
  description: "Explore Insuro Africa Group's five subsidiaries across logistics, technology, real estate, financial services, and insurance.",
};

export default function SolutionsPage() {
  return (
    <>
      <SolutionsHero />
      <SolutionsOverview />
      <CTABanner />
    </>
  );
}