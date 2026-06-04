import Hero from "@/components/sections/Hero";
import WhoWeAre from "@/components/sections/WhoWeAre";
import SolutionsGrid from "@/components/sections/solutionsGrid";
import WhyChooseUs from "@/components/sections/WhyChooseUs";
import IndustriesWeServe from "@/components/sections/IndustriesWeServe";
import CTABanner from "@/components/sections/CTABanner";

export default function Home() {
  return (
    <>
      <Hero />
      <WhoWeAre />
      <SolutionsGrid />
      <WhyChooseUs />
      <IndustriesWeServe />
      <CTABanner />
    </>
  );
}