import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Reveal } from "@/components/Reveal";
import { brand, projects, studio } from "@/data/studio-content";

const description = "Meet Atrium, an interior design studio in Bangkok and Tokyo: our story, principles, craft workshops and studios.";

export const metadata = {
  title: "Studio",
  description,
  alternates: { canonical: "/studio" },
  openGraph: { title: "Studio · Atrium", url: "/studio", description },
};

export default function StudioPage() {
  return (
    <div id="top">
      <Navbar page="studio" />
      <main id="main" className="pt-[76px]">
        <section id="studio" aria-labelledby="studio-h" className="mx-auto max-w-[1320px] px-6 pb-16 pt-10 md:px-10 md:pb-24 md:pt-16">
          <Reveal className="max-w-4xl">
            <p className="mono-label text-ink-2">{studio.eyebrow}</p>
            <h1 id="studio-h" className="font-display-tight mt-4 text-[clamp(2.6rem,6.2vw,5.5rem)] font-medium">{studio.heading}</h1>
          </Reveal>
          <div className="mt-10 grid gap-10 md:mt-16 lg:grid-cols-[1.25fr_1fr] lg:gap-16">
            <div className="relative aspect-[4/3] overflow-hidden rounded-[clamp(18px,2vw,28px)] bg-plaster">
              <Image src="/images/pavilion.webp" alt="Ceramics displayed beneath a skylight in an Atrium exhibition space" fill preload quality={90} sizes="(min-width: 1024px) 700px, 100vw" className="object-cover" />
            </div>
            <Reveal className="flex flex-col justify-between gap-10">
              <p className="text-lg leading-relaxed text-ink-2 md:text-xl">{studio.intro}</p>
              <dl className="grid grid-cols-2 border-t border-hairline">
                {studio.stats.map(s => (
                  <div key={s.label} className="border-b border-hairline py-5 odd:pr-4 even:border-l even:pl-5">
                    <dt className="mono-label text-ink-2">{s.label}</dt>
                    <dd className="font-display-tight mt-2 text-4xl font-medium md:text-5xl">{s.value}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>
        </section>

        <section aria-labelledby="principles-h" className="bg-light py-16 md:py-24">
          <div className="mx-auto max-w-[1320px] px-6 md:px-10">
            <p className="mono-label text-ink-2">Principles</p>
            <h2 id="principles-h" className="section-title font-display-tight mt-3 text-[clamp(2.2rem,4.5vw,4rem)] font-medium">How we work</h2>
            <ol className="mt-10 grid gap-px overflow-hidden rounded-3xl bg-hairline ring-1 ring-hairline sm:grid-cols-2 lg:grid-cols-4 md:mt-14">
              {studio.principles.map((p, i) => (
                <Reveal as="li" key={p.title} delay={i * 0.06} className="bg-light p-7 md:p-8">
                  <span className="mono-label text-oak">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="font-display-tight mt-8 text-2xl font-medium">{p.title}</h3>
                  <p className="mt-4 text-ink-2">{p.body}</p>
                </Reveal>
              ))}
            </ol>
          </div>
        </section>

        <section aria-labelledby="craft-h" className="py-16 md:py-24">
          <div className="mx-auto max-w-[1320px] px-6 md:px-10">
            <div className="grid gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
              <div>
                <p className="mono-label text-ink-2">Craft &amp; workshops</p>
                <h2 id="craft-h" className="section-title font-display-tight mt-3 text-[clamp(2.2rem,4.5vw,3.75rem)] font-medium">
                  Tested in light before it reaches site
                </h2>
                <ul className="mt-10 grid gap-4">
                  {studio.craft.map((c, i) => (
                    <Reveal as="li" key={c.title} delay={i * 0.06} className="rounded-2xl border border-hairline bg-light p-6">
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <h3 className="text-xl font-medium tracking-tight">{c.title}</h3>
                        <span className="mono-label text-oak">{c.location}</span>
                      </div>
                      <p className="mt-3 text-sm leading-relaxed text-ink-2">{c.detail}</p>
                    </Reveal>
                  ))}
                </ul>
              </div>

              <div>
                <p className="mono-label text-ink-2">Selected recognition</p>
                <h2 className="section-title font-display-tight mt-3 text-[clamp(2.2rem,4.5vw,3.75rem)] font-medium">
                  Press &amp; awards
                </h2>
                <ol className="mt-10 divide-y divide-hairline border-y border-hairline">
                  {studio.recognition.map((item, i) => (
                    <Reveal as="li" key={item.award} delay={i * 0.06} className="grid gap-1 py-5 sm:grid-cols-[4rem_1fr_auto] sm:items-baseline sm:gap-4">
                      <span className="mono-label text-oak">{item.year}</span>
                      <div>
                        <p className="font-medium text-ink">{item.award}</p>
                        <p className="mt-0.5 text-sm text-ink-2">{item.category}</p>
                      </div>
                      <span className="mono-label text-ink-3">{item.project}</span>
                    </Reveal>
                  ))}
                </ol>
              </div>
            </div>
          </div>
        </section>

        <section aria-labelledby="offices-h" className="bg-deep py-16 text-light md:py-24">
          <div className="mx-auto grid max-w-[1320px] gap-12 px-6 md:px-10 lg:grid-cols-[1fr_1.4fr]">
            <div>
              <p className="mono-label text-mustard">Studios</p>
              <h2 id="offices-h" className="font-display-tight mt-3 text-[clamp(2.2rem,4.5vw,4rem)] font-medium">Bangkok &amp; Tokyo</h2>
              <p className="mt-6 max-w-[40ch] text-light/80">We work across Southeast Asia and Japan, and take on selected projects elsewhere.</p>
              <h3 className="mono-label mt-10 text-mustard">Sectors</h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {studio.sectors.map(s => <li key={s} className="rounded-full border border-white/25 px-4 py-2 text-sm">{s}</li>)}
              </ul>
            </div>
            <ul className="grid gap-6 sm:grid-cols-2">
              {studio.offices.map((o, i) => (
                <li key={o.city} className="group relative flex min-h-[300px] flex-col justify-between overflow-hidden rounded-3xl border border-white/20 p-7 md:min-h-[360px]">
                  <Image
                    src={i === 0 ? "/images/hero-boardroom.webp" : "/images/ledge.webp"}
                    alt=""
                    fill
                    quality={90}
                    sizes="(min-width: 1024px) 380px, (min-width: 640px) 50vw, 100vw"
                    className="object-cover opacity-35 transition-transform duration-700 group-hover:scale-105"
                  />
                  <div aria-hidden className="pointer-events-none absolute inset-0 bg-gradient-to-t from-deep via-deep/70 to-deep/25" />
                  <p className="mono-label relative z-10 text-mustard">
                    {String(i + 1).padStart(2, "0")} · {i === 0 ? "Head studio" : "Japan studio"}
                  </p>
                  <div className="relative z-10 mt-auto pt-16">
                    <h3 className="font-display-tight text-3xl font-medium text-light md:text-4xl">{o.city}</h3>
                    <address className="mt-4 not-italic text-sm leading-relaxed text-light/85 md:text-base">
                      {o.address.map(l => <span key={l} className="block">{l}</span>)}
                    </address>
                    <p className="mt-3 text-sm text-light/70">{o.note}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section aria-label="Next steps" className="mx-auto flex max-w-[1320px] flex-wrap items-center justify-between gap-6 px-6 py-16 md:px-10 md:py-20">
          <p className="font-display-tight max-w-2xl text-[clamp(1.9rem,3.6vw,3rem)] font-medium">
            See {projects.length} selected projects, or tell us about yours.
          </p>
          <div className="flex flex-wrap gap-6">
            <Link href="/projects" className="more-link">View projects <ArrowRight size={16} /></Link>
            <Link href="/contact" className="more-link">Contact {brand.displayName} <ArrowRight size={16} /></Link>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
