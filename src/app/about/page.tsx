import type { Metadata } from "next";
import AboutHero from "@/components/sections/about/AboutHero";
import MissionVision from "@/components/sections/about/MissionVision";
import OurStory from "@/components/sections/about/OurStory";
import TeamSection from "@/components/sections/about/TeamSection";
import BuildOperateScale from "@/components/sections/about/BuildOperateScale";
import AboutCTA from "@/components/sections/about/AboutCTA";

export const metadata: Metadata = {
  title: "About Us",
  description: "Learn about Insuro Africa Group — our mission, vision, and how we build and scale businesses across Africa.",
};

export default function AboutPage() {
  return (
    <>
      <AboutHero />
      <MissionVision />
      <OurStory />
      <TeamSection />
      <BuildOperateScale />
      <AboutCTA />
    </>
  );
}