import type { Metadata } from "next";
import Script from "next/script";
import { Syne, DM_Sans } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { ThemeProvider } from "@/components/layout/ThemeProvider";
import PageLoader from "@/components/layout/PageLoader";

const syne = Syne({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-syne",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-dm",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.insuro.africa"),

  title: {
    default: "Insuro Africa Group",
    template: "%s | Insuro Africa Group",
  },

  description:
    "Insuro Africa Group is a pan-African technology and infrastructure company building and scaling businesses across logistics, technology, real estate, financial services, and insurance.",

  keywords: [
    "Insuro Africa",
    "African Technology Company",
    "Pan African Infrastructure",
    "Logistics Africa",
    "Insurance Technology",
    "Real Estate Africa",
    "Financial Services Africa",
    "African Innovation",
    "Technology Infrastructure",
    "Digital Transformation Africa",
  ],

  authors: [
    {
      name: "Insuro Africa",
      url: "https://www.insuro.africa",
    },
  ],

  creator: "Insuro Africa",
  publisher: "Insuro Africa",

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },

  alternates: {
    canonical: "https://www.insuro.africa",
  },

  openGraph: {
    title: "Insuro Africa Group",
    description:
      "Building the systems powering Africa through logistics, technology, real estate, financial services, and insurance.",

    url: "https://www.insuro.africa",
    siteName: "Insuro Africa",

    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Insuro Africa Group",
      },
    ],

    locale: "en_US",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "Insuro Africa Group",
    description:
      "Building the systems powering Africa through logistics, technology, real estate, financial services, and insurance.",
    images: ["/og-image.png"],
  },

  icons: {
    icon: [
      {
        url: "/favicon.svg",
        type: "image/svg+xml",
      },
      {
        url: "/favicon.ico",
      },
    ],
    shortcut: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },

  manifest: "/site.webmanifest",

  category: "Technology",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${syne.variable} ${dmSans.variable}`}
    >
      <Script
        id="organization-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Organization",
            name: "Insuro Africa Group",
            url: "https://www.insuro.africa",
            logo: "https://www.insuro.africa/logo.png",
            description: "Pan-African technology and infrastructure group.",
            sameAs: [
              "https://linkedin.com/company/insuro-africa",
              "https://twitter.com/insuroafrica",
            ],
          }),
        }}
      />
      <body style={{ fontFamily: "var(--font-dm), DM Sans, sans-serif" }}>
        <ThemeProvider>
          <PageLoader />
          <Navbar />
          <main>{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
