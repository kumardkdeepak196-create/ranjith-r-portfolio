import type { Metadata } from "next";
import { Inter, Manrope } from "next/font/google";
import "./globals.css";
import { portfolioData } from "@/data/portfolio";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

const configuredSiteUrl = process.env.NEXT_PUBLIC_SITE_URL;

export const metadata: Metadata = {
  metadataBase: new URL(portfolioData.siteUrl),
  title: "Ranjith R | Digital Marketing & Growth Specialist",
  description:
    "Ranjith R is a digital marketing professional with 5+ years of experience in SEO, Google Ads, Meta Ads, performance marketing, e-commerce and WordPress website development.",
  keywords: [
    "Ranjith R",
    "Digital Marketing Executive",
    "Digital Marketing & Growth Specialist",
    "SEO Specialist",
    "SEM",
    "SMM",
    "Performance Marketing",
    "Google Ads",
    "Meta Ads",
    "WordPress Development",
    "E-Commerce Marketing",
  ],
  authors: [{ name: "Ranjith R" }],
  ...(configuredSiteUrl ? { alternates: { canonical: "/" } } : {}),
  openGraph: {
    type: "website",
    title: "Ranjith R | Digital Marketing & Growth Specialist",
    description:
      "Ranjith R is a digital marketing professional with 5+ years of experience in SEO, Google Ads, Meta Ads, performance marketing, e-commerce and WordPress website development.",
    siteName: "Ranjith R Portfolio",
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: "Ranjith R | Digital Marketing & Growth Specialist",
    description:
      "5+ years of experience in SEO, Google Ads, Meta Ads, performance marketing, e-commerce and WordPress website development.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: portfolioData.person.name,
    jobTitle: portfolioData.person.title,
    description:
      "Digital Marketing Executive with 5+ years of experience in SEO, SEM, SMM, Performance Marketing, E-Commerce, and WordPress Development.",
    email: `mailto:${portfolioData.contact.email}`,
    sameAs: [portfolioData.contact.linkedinUrl],
    alumniOf: [
      {
        "@type": "EducationalOrganization",
        name: "Gnynanamani College of Engineering",
      },
      {
        "@type": "EducationalOrganization",
        name: "IPCS Global",
      },
    ],
    knowsAbout: [
      "Search Engine Optimization",
      "Google Ads",
      "Meta Ads",
      "Performance Marketing",
      "Social Media Marketing",
      "E-Commerce Marketing",
      "WordPress Development",
      "Google Analytics",
      "Google Tag Manager",
    ],
  };

  return (
    <html
      lang="en"
      className={`${manrope.variable} ${inter.variable} scroll-smooth antialiased`}
    >
      <body className="min-h-screen bg-[#F7F6F2] text-[#1B211E] selection:bg-[#B9D2C0] selection:text-[#0B2B23]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-full focus:bg-[#123D32] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white focus:shadow-lg"
        >
          Skip to main content
        </a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
