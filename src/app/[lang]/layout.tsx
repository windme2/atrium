import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { ViewTransition } from "react";
import "@fontsource-variable/inter/index.css";
import "@fontsource-variable/noto-sans-thai/index.css";
import { Providers } from "@/components/Providers";
import { brand, heroImage } from "@/data/studio-content";
import { getContent } from "@/i18n/content";
import { hasLocale, localizePath, locales, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { alternatesFor } from "@/i18n/metadata";
import "../globals.css";

export function generateStaticParams() {
  return locales.map(lang => ({ lang }));
}

export async function generateMetadata({ params }: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const t = getDictionary(lang);
  const title = t.meta.homeTitle;
  return {
    metadataBase: new URL(brand.siteUrl),
    title: { default: title, template: `%s | ${brand.displayName}` },
    description: t.meta.description,
    alternates: alternatesFor(lang, "/"),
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
      description: t.meta.description,
      url: localizePath(lang, "/"),
      locale: lang === "th" ? "th_TH" : "en_US",
      images: [{ url: "/images/og.jpg", width: 1200, height: 630, alt: heroImage.alt }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: t.meta.description,
      images: ["/images/og.jpg"],
    },
  };
}

export const viewport: Viewport = {
  themeColor: "#f7f6f4",
  colorScheme: "light",
};

const jsonLd = (lang: Locale, description: string) => ({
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
      sameAs: brand.socials.map(s => s.href),
    },
    {
      "@type": ["ProfessionalService", "LocalBusiness"],
      "@id": `${brand.siteUrl}/#interior-design`,
      name: brand.displayName,
      description,
      url: brand.siteUrl,
      inLanguage: lang,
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
});

export default async function RootLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const t = getDictionary(lang);
  const c = getContent(lang);

  return (
    <html lang={lang} data-scroll-behavior="smooth">
      <body>
        <a
          href="#main"
          className="mono-label fixed left-4 top-4 z-[200] -translate-y-20 bg-mustard px-4 py-3 text-deep transition-transform focus:translate-y-0"
        >
          {t.skip}
        </a>
        <Providers lang={lang} t={t} c={c}>
          {/* Page-change crossfade. Lives here, not in each page: see the view-transition notes in globals.css. */}
          <ViewTransition default="page-swap">{children}</ViewTransition>
        </Providers>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd(lang, t.meta.description)).replace(/</g, "\\u003c") }}
        />
      </body>
    </html>
  );
}
