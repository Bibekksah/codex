import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import { AnimationOrchestrator } from "@/components/AnimationOrchestrator";
import { ParticleBackground } from "@/components/ParticleBackground";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { profile } from "@/data/profile";
import { getSiteUrl } from "@/lib/site-url";
import "lenis/dist/lenis.css";
import "./globals.scss";

const displayFont = Space_Grotesk({ variable: "--font-display", subsets: ["latin"], display: "swap" });
const bodyFont = Inter({ variable: "--font-body", subsets: ["latin"], display: "swap" });
const monoFont = JetBrains_Mono({ variable: "--font-mono", subsets: ["latin"], display: "swap" });

const siteUrl = getSiteUrl();
const socialImage = siteUrl ? "/og-image" : undefined;
const description =
  "I’m Bibek Kumar Sah, a computer science student focused on AI and machine learning. Explore my ongoing work in handwritten prescription recognition, OCR, and applied AI.";

export const metadata: Metadata = {
  ...(siteUrl ? { metadataBase: siteUrl } : {}),
  title: {
    default: "Bibek Kumar Sah — AI/ML Engineer",
    template: "%s | Bibek Kumar Sah",
  },
  description,
  applicationName: "Bibek Kumar Sah Portfolio",
  keywords: [
    "Bibek Kumar Sah",
    "AI/ML Engineer",
    "Machine Learning",
    "Computer Vision",
    "Python Developer",
    "OCR",
  ],
  openGraph: {
    type: "profile",
    title: "Bibek Kumar Sah — AI/ML Engineer",
    description,
    siteName: "Bibek Kumar Sah",
    ...(siteUrl ? { url: siteUrl.href } : {}),
    ...(socialImage ? { images: [{ url: socialImage, width: 1200, height: 630, alt: "Bibek Kumar Sah — AI/ML Engineer" }] } : {}),
  },
  twitter: {
    card: socialImage ? "summary_large_image" : "summary",
    title: "Bibek Kumar Sah — AI/ML Engineer",
    description,
    ...(socialImage ? { images: [socialImage] } : {}),
  },
  ...(siteUrl ? { alternates: { canonical: siteUrl.href } } : {}),
};

export const viewport: Viewport = {
  themeColor: "#080808",
  colorScheme: "dark",
};

function PersonJsonLd() {
  const person = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    jobTitle: "AI/ML Engineer",
    description: profile.introduction,
    knowsAbout: ["Artificial intelligence", "Machine learning", "Deep learning", "Computer vision", "Optical character recognition", "Python"],
    sameAs: [profile.links.github, profile.links.linkedin, profile.links.x],
    email: `mailto:${profile.links.email}`,
    ...(siteUrl ? { url: siteUrl.href } : {}),
  };
  const safeJson = JSON.stringify(person).replace(/</g, "\\u003c");

  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJson }} />;
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${displayFont.variable} ${bodyFont.variable} ${monoFont.variable}`}>
      <body>
        <a className="skip-link" href="#main">Skip to content</a>
        <ParticleBackground />
        <Header />
        <AnimationOrchestrator />
        {children}
        <Footer />
        <PersonJsonLd />
      </body>
    </html>
  );
}
