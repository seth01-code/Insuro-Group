import type { Metadata } from "next";
import { Truck } from "lucide-react";
import SubsidiaryPage from "@/components/sections/solutions/SubsidiaryPage";

export const metadata: Metadata = {
  title: "Warehousing & Logistics",
  description: "End-to-end logistics infrastructure powering the movement of goods across Africa.",
};

export default function LogisticsPage() {
  return (
    <SubsidiaryPage
      number="01"
      name="Warehousing & Logistics"
      tagline="Powering the movement of goods across Africa."
      desc="End-to-end logistics infrastructure including warehousing, freight movement, and supply chain solutions that enable businesses to move goods efficiently across Africa and globally."
      longDesc="Africa's logistics sector is one of the most critical and underserved infrastructure gaps on the continent. Businesses lose billions annually to inefficient supply chains, fragmented freight networks, and lack of reliable warehousing. Insuro Africa's Logistics division is built to solve this — providing a fully integrated logistics infrastructure that connects businesses to reliable, scalable, and technology-powered movement of goods. Whether you're an e-commerce brand moving thousands of packages daily, an importer navigating complex cross-border trade, or an enterprise managing a multi-node supply chain, we have the infrastructure and expertise to power your operations."
      slug="logistics"
      serves={["E-commerce businesses", "SMEs & large enterprises", "Importers & exporters", "Logistics companies (3PLs)", "Manufacturing companies"]}
      offerings={[
        { title: "Aggregated Shipping & Freight", desc: "Access to a network of vetted freight providers, aggregated under one platform for better rates, reliability, and visibility." },
        { title: "Warehousing & Fulfillment", desc: "Modern warehousing facilities with real-time inventory management, order fulfillment, and last-mile delivery coordination." },
        { title: "Cross-Border Logistics", desc: "End-to-end management of cross-border trade including customs documentation, compliance, and multi-country freight coordination." },
        { title: "Supply Chain Optimization", desc: "Technology-driven supply chain analysis and optimization tools that reduce cost, improve speed, and increase visibility across your operations." },
      ]}
      whyUs={[
        "Technology-first approach with real-time tracking and visibility across every shipment",
        "Aggregated network giving you access to better rates without sacrificing reliability",
        "End-to-end ownership — we manage the full logistics chain, not just one piece",
        "Pan-African infrastructure designed to scale with your business across borders",
        "Dedicated account management and operational support at every stage",
      ]}
    />
  );
}