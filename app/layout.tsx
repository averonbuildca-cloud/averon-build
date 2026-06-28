import type { Metadata } from "next";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { company, localSeoKeywords } from "@/lib/site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(company.url),
  title: {
    default: "Averon Build | Premium GTA Construction & Hardscape Contractor",
    template: "%s | Averon Build"
  },
  description: "Averon Build provides premium interlock, pavers, asphalt paving, concrete flatwork, retaining walls, outdoor kitchens, pergolas, grading, excavation, commercial hardscape construction, and snow removal across the GTA and Southern Ontario.",
  keywords: [
    "Averon Build",
    "GTA construction contractor",
    "Toronto landscape construction",
    "premium hardscape contractor",
    "interlock installation GTA",
    "commercial hardscape construction",
    ...localSeoKeywords
  ],
  alternates: {
    canonical: company.url
  },
  openGraph: {
    title: "Averon Build | Premium Outdoor Construction Across the GTA",
    description: "High-end residential and commercial hardscape, paving, concrete, outdoor living, grading, excavation, and snow removal across Southern Ontario.",
    url: company.url,
    siteName: "Averon Build",
    images: [{ url: "/images/residential-outdoor-living.png", width: 1600, height: 1200, alt: "Premium Averon Build outdoor living project" }],
    locale: "en_CA",
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title: "Averon Build | Premium GTA Contractor",
    description: "Premium hardscape, paving, concrete, outdoor living, commercial construction, and snow removal across the GTA.",
    images: ["/images/residential-outdoor-living.png"]
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-CA">
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
