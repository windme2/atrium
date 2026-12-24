import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Parallax } from "./Parallax";
import { Reveal } from "./Reveal";
import { SectionHeader } from "./SectionHeader";
import { getLocale } from "@/i18n/server";

export async function StudioPreview() {
  const { t, c, href } = await getLocale();
  const { studio } = c;
  return (
    <section id="studio" aria-labelledby="studio-h" className="bg-obsidian py-12 md:py-24">
      <div className="mx-auto grid max-w-[1320px] items-center gap-8 px-6 md:px-10 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
        <Reveal className="relative aspect-[4/3] overflow-hidden rounded-[clamp(18px,2vw,28px)] bg-plaster">
          <Parallax>
            <Image
              src="/images/pavilion.webp"
              alt={t.studioPreview.imageAlt}
              fill
              quality={90}
              sizes="(min-width: 1024px) 700px, 100vw"
              className="object-cover"
            />
          </Parallax>
        </Reveal>
        <div>
          <div id="studio-h">
            <SectionHeader eyebrow={studio.eyebrow} heading={studio.heading} />
          </div>
          <Reveal>
            <p className="mt-5 max-w-[52ch] text-base leading-relaxed text-ink-2 md:mt-7 md:text-lg">{studio.intro}</p>
            <dl className="mt-7 grid grid-cols-2 border-t border-hairline md:mt-10">
              {studio.stats.map(s => (
                <div key={s.label} className="border-b border-hairline py-4 odd:pr-4 even:border-l even:pl-5 md:py-5">
                  <dt className="mono-label text-ink-2">{s.label}</dt>
                  <dd className="font-display-tight mt-1 text-3xl font-medium md:mt-2 md:text-4xl">{s.value}</dd>
                </div>
              ))}
            </dl>
            <Link href={href("/studio")} className="more-link mt-7 inline-flex md:mt-9">
              {t.studioPreview.meet} <ArrowRight size={16} />
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
