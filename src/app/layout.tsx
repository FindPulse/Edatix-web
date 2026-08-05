import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import Analytics from "@/components/sections/Analytics";
import CustomCursor from "@/components/ui/CustomCursor";

const geist = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

// TODO: Set NEXT_PUBLIC_BASE_URL in your Vercel environment variables once your custom domain is live.
const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL ?? "https://edatix.com";

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  title: {
    default: "Edatix — Tire & Wheel E-Commerce Data Services",
    template: "%s | Edatix",
  },
  description:
    "Done-for-you e-commerce data and operations for tire & wheel retailers, wholesalers, and distributors. Catalog management, MAP compliance, fitment data, freight ops — built exclusively for the tire industry.",
  keywords: [
    "tire e-commerce data",
    "wheel catalog management",
    "MAP compliance tire",
    "fitment data validation",
    "ACES PIES tire data",
    "oversized freight tires",
    "tire catalog operations",
  ],
  openGraph: {
    type: "website",
    siteName: "Edatix",
    title: "Edatix — Tire & Wheel E-Commerce Data Services",
    description:
      "Done-for-you catalog management, MAP compliance, fitment data, and freight ops. Built exclusively for tire & wheel businesses.",
    url: BASE_URL,
    // TODO: Create a 1200×630 OG image, place it at /public/og-image.png, then uncomment:
    // images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "Edatix — Tire & Wheel Data" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Edatix — Tire & Wheel E-Commerce Data Services",
    description:
      "Done-for-you e-commerce data ops for tire & wheel businesses.",
    // TODO: images: ["/og-image.png"],
  },
  robots: { index: true, follow: true },
  alternates: { canonical: BASE_URL },
  // TODO: Set NEXT_PUBLIC_GSC_VERIFICATION in Vercel env vars to activate Search Console ownership verification
  verification: {
    google: process.env.NEXT_PUBLIC_GSC_VERIFICATION || undefined,
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${BASE_URL}/#organization`,
      name: "Edatix",
      url: BASE_URL,
      description:
        "Done-for-you e-commerce data and operations for tire & wheel retailers, wholesalers, and distributors.",
      contactPoint: {
        "@type": "ContactPoint",
        email: "info@edatix.com",
        contactType: "customer service",
        availableLanguage: "English",
      },
    },
    {
      "@type": "WebSite",
      "@id": `${BASE_URL}/#website`,
      url: BASE_URL,
      name: "Edatix",
      publisher: { "@id": `${BASE_URL}/#organization` },
    },
    {
      "@type": "Service",
      "@id": `${BASE_URL}/#service`,
      name: "Tire & Wheel E-Commerce Data Operations",
      provider: { "@id": `${BASE_URL}/#organization` },
      serviceType: "E-Commerce Data Management",
      description:
        "Catalog data management, MAP compliance monitoring, ACES/PIES fitment validation, and freight cost operations for tire and wheel businesses.",
      areaServed: "US",
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Edatix Services",
        itemListElement: [
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "Product Listings & Catalog Data" } },
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "Pricing Management & MAP Compliance" } },
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "Orders & Shipping Operations" } },
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "Free Tire Fitment Chatbot" } },
        ],
      },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geist.variable} h-full antialiased`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-full flex flex-col bg-surface text-ink">
        <CustomCursor />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <Analytics />
      </body>
    </html>
  );
}
