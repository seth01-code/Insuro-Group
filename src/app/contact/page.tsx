import type { Metadata } from "next";
import ContactPage from "@/components/sections/contact/ContactPage";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with Insuro Africa Group — whether you're an investor, partner, or business looking to grow.",
};

export default function Contact() {
  return <ContactPage />;
}