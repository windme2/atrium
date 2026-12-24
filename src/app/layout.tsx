import type { Metadata, Viewport } from "next";
import { ViewTransition } from "react";
import "@fontsource-variable/inter/index.css";
import { Providers } from "@/components/Providers";
import { brand, heroImage } from "@/data/studio-content";
import "./globals.css";

const title = `${brand.displayName} | Architectural Interior Design Studio`;

export const metadata: Metadata = {
  metadataBase: new URL(brand.siteUrl),
  title: { default: title, template: `%s · ${brand.displayName}` },
  description: brand.description,
  alternates: { canonical: "/" },
  robots: {
    index: false,
    follow: false,
    nocache: true,
    googleBot: { index: false, follow: false, noimageindex: true },
  },
  openGraph: {
    type: "website",
    siteName: brand.displayName,
    title,
    description: brand.description,
    url: "/",
    images: [{ url: "/images/og.jpg", width: 1200, height: 630, alt: heroImage.alt }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description: brand.description,
    images: ["/images/og.jpg"],
  },
};

export const viewport: Viewport = {
  themeColor: "#f7f6f4",
  colorScheme: "light",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${brand.siteUrl}/#org`,
      name: brand.displayName,
      url: brand.siteUrl,
      logo: `${brand.siteUrl}/atrium.svg`,
      email: brand.email,
      foundingDate: String(brand.founded),
      sameAs: brand.socials.map((s) => s.href),
    },
    {
      "@type": ["ProfessionalService", "LocalBusiness"],
      "@id": `${brand.siteUrl}/#interior-design`,
      name: brand.displayName,
      description: brand.description,
      url: brand.siteUrl,
      image: `${brand.siteUrl}${heroImage.src}`,
      serviceType: "Interior Design",
      areaServed: ["Bangkok", "Singapore"],
      parentOrganization: { "@id": `${brand.siteUrl}/#org` },
      address: {
        "@type": "PostalAddress",
        streetAddress: brand.address[0],
        addressLocality: "Bangkok",
        addressCountry: "TH",
      },
      geo: { "@type": "GeoCoordinates", latitude: 13.7248, longitude: 100.5269 },
    },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body>
        <a
          href="#main"
          className="mono-label fixed left-4 top-4 z-[200] -translate-y-20 bg-mustard px-4 py-3 text-deep transition-transform focus:translate-y-0"
        >
          Skip to content
        </a>
        <Providers>
          {/* Page-change crossfade. Lives here, not in each page: see the view-transition notes in globals.css. */}
          <ViewTransition default="page-swap">{children}</ViewTransition>
        </Providers>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
        />
      </body>
    </html>
  );
}
