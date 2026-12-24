import { Accordion } from "./Accordion";
import { SectionHeader } from "./SectionHeader";
import { faq } from "@/data/studio-content";

/** Questions people ask before writing in. Server-rendered list, plus FAQPage structured data. */
export function Faq({ className = "" }: { className?: string }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.map(item => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };

  return (
    <section aria-labelledby="faq-h" className={className}>
      <div className="mx-auto grid max-w-[1320px] gap-10 px-6 md:px-10 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
        <div id="faq-h">
          <SectionHeader eyebrow="FAQ" heading="Before you get in touch" />
        </div>
        <div className="border-t border-hairline">
          {faq.map(item => (
            <Accordion key={item.question} label={item.question} className="border-b border-hairline" buttonClassName="py-5 text-base">
              <p className="max-w-[62ch] pb-6 text-sm leading-relaxed text-ink-2 md:text-base">{item.answer}</p>
            </Accordion>
          ))}
        </div>
      </div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
    </section>
  );
}
