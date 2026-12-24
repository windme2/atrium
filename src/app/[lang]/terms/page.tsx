import type { Metadata } from "next";
import { defaultLocale, hasLocale } from "@/i18n/config";
import { pageMetadata } from "@/i18n/metadata";
import Link from "next/link";
import { getLocale } from "@/i18n/server";
import { LegalPage, type LegalSection } from "@/components/LegalPage";
import { brand, legal } from "@/data/studio-content";
import { termsIntroTh, termsSectionsTh } from "@/data/legal.th";

export async function generateMetadata({ params }: PageProps<"/[lang]/terms">): Promise<Metadata> {
  const { lang } = await params;
  return pageMetadata(hasLocale(lang) ? lang : defaultLocale, "terms", "/terms");
}

const buildSections = (href: (path: string) => string): LegalSection[] => [
  {
    id: "acceptance",
    title: "About these terms",
    body: (
      <p>
        These terms apply to your use of this website, operated by {legal.company} (“Atrium”, “we”, “us”). By using the site you agree to
        them. If you do not agree, please do not use the site.
      </p>
    ),
  },
  {
    id: "demo",
    title: "Demonstration website",
    body: (
      <p>
        This website is a demonstration. The enquiry form does not send or store messages, and submitting it does not create any request,
        booking or agreement with Atrium. Studio details, figures and people shown may be illustrative.
      </p>
    ),
  },
  {
    id: "services",
    title: "No offer or professional advice",
    body: (
      <>
        <p>
          Content on this site, including project descriptions, material specifications, acoustic values and timelines, is general
          information about our past work. It is not an offer, quotation or professional advice for your project.
        </p>
        <p>
          Design services are provided only under a separate written agreement that sets out scope, fees and responsibilities. If that
          agreement conflicts with these terms, the agreement prevails.
        </p>
      </>
    ),
  },
  {
    id: "ip",
    title: "Intellectual property",
    body: (
      <>
        <p>
          All content on this site, including text, photographs, drawings, visualisations, the Atrium name and logo, and the site design,
          belongs to Atrium or its licensors and is protected by copyright and trademark law.
        </p>
        <p>
          You may view and share links to pages for personal, non-commercial reference, such as discussing a project with us. You may not
          copy, modify, republish, train AI models on, or commercially use any content without our written permission.
        </p>
        <p>Some images are marked as AI concept visualisations. They illustrate design intent and do not show completed, built spaces.</p>
      </>
    ),
  },
  {
    id: "conduct",
    title: "Acceptable use",
    body: (
      <ul>
        <li>Do not attempt to disrupt, overload or gain unauthorised access to the site or its systems.</li>
        <li>Do not use automated tools to scrape or harvest content or contact details.</li>
        <li>Do not submit unlawful, misleading or harmful material, or anyone else’s personal data without permission.</li>
      </ul>
    ),
  },
  {
    id: "links",
    title: "Third-party links",
    body: (
      <p>
        Links to other websites, such as social media profiles, are provided for convenience. We are not responsible for their content or
        privacy practices.
      </p>
    ),
  },
  {
    id: "disclaimer",
    title: "Disclaimer",
    body: (
      <p>
        We aim to keep the site accurate and available, but it is provided “as is” and “as available”. To the extent permitted by law, we
        make no warranty that it will be uninterrupted, error-free or free of harmful components.
      </p>
    ),
  },
  {
    id: "liability",
    title: "Limitation of liability",
    body: (
      <p>
        To the extent permitted by Thai law, Atrium is not liable for indirect or consequential loss, or for loss of profit, data or
        opportunity, arising from your use of the site or reliance on its content. Nothing in these terms limits liability that cannot be
        limited by law, including liability for fraud, wilful misconduct or gross negligence.
      </p>
    ),
  },
  {
    id: "privacy",
    title: "Privacy",
    body: (
      <p>
        Our <Link href={href("/privacy")}>Privacy Policy</Link> explains how we handle personal data under the PDPA.
      </p>
    ),
  },
  {
    id: "law",
    title: "Governing law",
    body: (
      <p>
        These terms are governed by the laws of the Kingdom of Thailand. The courts of Bangkok have exclusive jurisdiction over any dispute
        arising from them.
      </p>
    ),
  },
  {
    id: "changes",
    title: "Changes and contact",
    body: (
      <p>
        We may update these terms by posting a new version on this page. Continued use of the site after an update means you accept the
        revised terms. Questions? Email <a href={`mailto:${brand.email}`}>{brand.email}</a>.
      </p>
    ),
  },
];

export default async function TermsPage() {
  const { lang, t, href } = await getLocale();
  const thai = lang === "th";
  return (
    <LegalPage
      title={t.legalPage.titles["/terms"]}
      intro={thai ? termsIntroTh : <p>Please read these terms carefully before using the Atrium website.</p>}
      sections={thai ? termsSectionsTh(href) : buildSections(href)}
    />
  );
}
