import type { Metadata } from "next";
import { defaultLocale, hasLocale } from "@/i18n/config";
import { pageMetadata } from "@/i18n/metadata";
import Link from "next/link";
import { getLocale } from "@/i18n/server";
import { LegalPage, type LegalSection } from "@/components/LegalPage";
import { brand, legal } from "@/data/studio-content";
import { privacyIntroTh, privacySectionsTh } from "@/data/legal.th";

export async function generateMetadata({ params }: PageProps<"/[lang]/privacy">): Promise<Metadata> {
  const { lang } = await params;
  return pageMetadata(hasLocale(lang) ? lang : defaultLocale, "privacy", "/privacy");
}

const mail = (address: string) => <a href={`mailto:${address}`}>{address}</a>;

const buildSections = (href: (path: string) => string): LegalSection[] => [
  {
    id: "controller",
    title: "Who we are",
    body: (
      <>
        <p>
          {legal.company} (“Atrium”, “we”, “us”) is the data controller for personal data collected through this website and through
          enquiries made to our studios. Our registered studio is at {brand.address.join(", ")}.
        </p>
        <p>
          For any privacy question or request, contact our Data Protection Officer at {mail(legal.privacyEmail)} or write to the address
          above, marked “Attention: Data Protection Officer”.
        </p>
      </>
    ),
  },
  {
    id: "data",
    title: "Personal data we collect",
    body: (
      <>
        <p>We collect only what we need to respond to you and run our projects:</p>
        <ul>
          <li>
            <strong>Enquiry details:</strong> name, email address, project type, estimated area, your brief and any projects you save as
            inspiration.
          </li>
          <li>
            <strong>Correspondence:</strong> emails, call notes and meeting notes when you contact us or become a client.
          </li>
          <li>
            <strong>Client project data:</strong> site address, drawings, photographs of your space, billing contact and payment details
            needed to deliver a contract.
          </li>
          <li>
            <strong>Technical data:</strong> IP address, browser type, pages requested and timestamps recorded in standard server logs by
            our hosting provider.
          </li>
        </ul>
        <p>
          We do not intentionally collect sensitive personal data as defined in Section 26 of the PDPA. Please do not include it in your
          brief.
        </p>
      </>
    ),
  },
  {
    id: "purposes",
    title: "Why we use it and our legal basis",
    body: (
      <table>
        <thead>
          <tr>
            <th scope="col">Purpose</th>
            <th scope="col">Legal basis (PDPA)</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Reply to your enquiry and prepare a proposal</td>
            <td>Steps taken at your request before entering a contract (Section 24(3))</td>
          </tr>
          <tr>
            <td>Design, supervise and hand over a project; invoicing</td>
            <td>Performance of a contract (Section 24(3))</td>
          </tr>
          <tr>
            <td>Keep records for tax and accounting</td>
            <td>Legal obligation (Section 24(6))</td>
          </tr>
          <tr>
            <td>Keep the website secure and working</td>
            <td>Legitimate interests (Section 24(5))</td>
          </tr>
          <tr>
            <td>Send studio news or project invitations</td>
            <td>Your consent (Section 19), which you may withdraw at any time</td>
          </tr>
        </tbody>
      </table>
    ),
  },
  {
    id: "browser",
    title: "Cookies and browser storage",
    body: (
      <>
        <p>
          This website does not use advertising or analytics cookies. When you bookmark a project, its identifier is stored in your
          browser’s local storage under <code>atrium.saved</code> so your selection is still there next time. It never leaves your device
          unless you include it in an enquiry. You can clear it at any time by removing the bookmarks or clearing site data in your browser.
        </p>
      </>
    ),
  },
  {
    id: "demo",
    title: "About the enquiry form on this site",
    body: (
      <p>
        This website is currently a demonstration. The enquiry form does not transmit or store the details you type: the brief preview is
        created inside your browser and is discarded when you leave the page. To reach the studio, email {mail(brand.email)}.
      </p>
    ),
  },
  {
    id: "sharing",
    title: "Who we share it with",
    body: (
      <>
        <p>We never sell personal data. We share it only where needed, with:</p>
        <ul>
          <li>Contractors, workshops and consultants engaged on your project, limited to what they need to build it;</li>
          <li>Service providers for hosting, email, file storage and accounting, under written data-processing terms;</li>
          <li>Authorities, when required by law.</li>
        </ul>
      </>
    ),
  },
  {
    id: "transfers",
    title: "International transfers",
    body: (
      <p>
        Some data may be processed in Singapore or other countries where our studio or service providers operate. Where we transfer personal
        data outside Thailand we do so in line with Sections 28–29 of the PDPA, using destinations with adequate protection standards or
        appropriate safeguards such as contractual commitments.
      </p>
    ),
  },
  {
    id: "retention",
    title: "How long we keep it",
    body: (
      <ul>
        <li>Enquiries that do not become projects: up to 2 years from our last contact.</li>
        <li>Client project files and correspondence: 10 years after handover, to support warranty and liability claims.</li>
        <li>Accounting records: as long as Thai tax and accounting law requires (currently at least 5 years).</li>
        <li>Server logs: up to 90 days.</li>
      </ul>
    ),
  },
  {
    id: "rights",
    title: "Your rights",
    body: (
      <>
        <p>Under the PDPA you have the right to:</p>
        <ul>
          <li>withdraw consent at any time, without affecting processing that took place before;</li>
          <li>access and obtain a copy of your personal data, and ask how we obtained it;</li>
          <li>receive your data in a machine-readable format or have it sent to another controller;</li>
          <li>object to processing based on legitimate interests or for direct marketing;</li>
          <li>request deletion, destruction or anonymisation of your data;</li>
          <li>request that we restrict the use of your data;</li>
          <li>ask us to correct data that is inaccurate, incomplete or out of date.</li>
        </ul>
        <p>
          Email {mail(legal.privacyEmail)} to make a request. We may ask you to verify your identity and will respond within 30 days. If you
          believe we have not handled your data lawfully, you may complain to the Office of the Personal Data Protection Committee (PDPC),
          Thailand.
        </p>
      </>
    ),
  },
  {
    id: "security",
    title: "Security",
    body: (
      <p>
        We protect personal data with access controls, encrypted connections and limited staff access. If a breach is likely to risk your
        rights, we will notify the PDPC within 72 hours of becoming aware of it and inform you without undue delay where the risk is high.
      </p>
    ),
  },
  {
    id: "minors",
    title: "Children",
    body: (
      <p>
        Our services are intended for adults. We do not knowingly collect personal data from anyone under 20 without the consent of a parent
        or guardian.
      </p>
    ),
  },
  {
    id: "changes",
    title: "Changes to this policy",
    body: (
      <p>
        We will post any update on this page and change the date above. Significant changes will be highlighted on the site. Please also
        read our <Link href={href("/terms")}>Terms of Service</Link>.
      </p>
    ),
  },
];

export default async function PrivacyPage() {
  const { lang, t, href } = await getLocale();
  const thai = lang === "th";
  return (
    <LegalPage
      title={t.legalPage.titles["/privacy"]}
      intro={
        thai ? (
          privacyIntroTh
        ) : (
          <p>
            This policy explains what personal data Atrium collects, why, and the choices you have, in line with Thailand’s Personal Data
            Protection Act B.E. 2562 (2019).
          </p>
        )
      }
      sections={thai ? privacySectionsTh(href) : buildSections(href)}
    />
  );
}
