import type { Metadata } from "next";
import { Suspense, ViewTransition } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Accordion } from "@/components/Accordion";
import { SaveButton } from "@/components/Collection";
import { CropImage } from "@/components/CropImage";
import { Footer } from "@/components/Footer";
import { Magnetic } from "@/components/Magnetic";
import { Navbar } from "@/components/Navbar";
import { Reveal } from "@/components/Reveal";
import { Stagger, StaggerItem } from "@/components/Stagger";
import { TextReveal } from "@/components/TextReveal";
import { crops, projects } from "@/data/studio-content";
import { defaultLocale, hasLocale, localizePath } from "@/i18n/config";
import { fmt } from "@/i18n/config";
import { getContent } from "@/i18n/content";
import { getDictionary } from "@/i18n/dictionaries";
import { alternatesFor } from "@/i18n/metadata";
import { firstSentence, projectFacts } from "@/i18n/project";
import { getLocale } from "@/i18n/server";
import { cn, galleryCols, galleryItemSpan } from "@/lib/utils";

export function generateStaticParams() {
  return projects.map(p => ({ slug: p.id }));
}

export async function generateMetadata({ params }: PageProps<"/[lang]/projects/[slug]">): Promise<Metadata> {
  const { lang: rawLang, slug } = await params;
  const lang = hasLocale(rawLang) ? rawLang : defaultLocale;
  const project = getContent(lang).projects.find(p => p.id === slug);
  if (!project) return { title: getDictionary(lang).project.notFound };
  const description = project.summary ?? firstSentence(project.concept);
  const image = crops[project.preview].src;
  return {
    title: project.name,
    description,
    alternates: alternatesFor(lang, `/projects/${project.id}`),
    openGraph: {
      title: `${project.name} | Atrium`,
      description,
      url: localizePath(lang, `/projects/${project.id}`),
      locale: lang === "th" ? "th_TH" : "en_US",
      images: [{ url: image, alt: getContent(lang).captions[project.preview] ?? crops[project.preview].caption }],
    },
  };
}

export default function ProjectPage({ params }: PageProps<"/[lang]/projects/[slug]">) {
  return (
    <Suspense fallback={<div className="min-h-svh bg-obsidian" aria-hidden />}>
      <ProjectContent params={params} />
    </Suspense>
  );
}

async function ProjectContent({ params }: Pick<PageProps<"/[lang]/projects/[slug]">, "params">) {
  const { slug } = await params;
  const { t, c, href, caption } = await getLocale();
  const index = c.projects.findIndex(p => p.id === slug);
  if (index === -1) notFound();
  const all = c.projects;
  const project = all[index];
  const prev = all[(index - 1 + all.length) % all.length];
  const next = all[(index + 1) % all.length];
  const notes = c.designNotes[project.preview];
  const threeGalleryColumns = galleryCols(project.gallery.length - 1) === 3;

  return (
    <div id="top">
      <Navbar page="projects" />
      <main id="main" className="pt-[76px]">
        <article className="mx-auto max-w-[1320px] px-6 pb-16 pt-8 md:px-10 md:pb-24 md:pt-14">
          {/* 01 · Hero & Cover */}
          <nav aria-label="Breadcrumb" className="mono-label text-ink-2">
            <ol className="flex flex-wrap items-center gap-2">
              <li>
                <Link href={href("/projects")} className="hover:text-oak">
                  {t.nav["/projects"]}
                </Link>
              </li>
              <li aria-hidden>/</li>
              <li aria-current="page" className="text-ink">
                {project.name}
              </li>
            </ol>
          </nav>

          <Reveal>
            <header className="mt-6 flex flex-wrap items-end justify-between gap-6">
              <div>
                <h1 className="font-display-tight text-[clamp(2.6rem,7vw,5.75rem)] font-medium">{project.name}</h1>
                <p className="mono-label mt-4 text-oak">
                  {project.year} · {project.type} · {project.location}
                </p>
              </div>
              <SaveButton project={project} className="mb-2 border border-hairline" />
            </header>
          </Reveal>

          <div>
            {/* No Reveal here: the cover must be visible on the first frame so the card can morph into it. */}
            <ViewTransition name={`project-${project.id}`} share="project-morph" default="none">
              <CropImage
                crop={project.preview}
                alt={caption(project.preview)}
                sizes="(min-width: 1320px) 1240px, 100vw"
                className="mt-8 aspect-[16/10] rounded-[clamp(18px,2vw,28px)] md:mt-10 md:aspect-[21/10]"
                priority
                parallax
              />
            </ViewTransition>
            <Reveal delay={0.08} className="mt-3 flex flex-wrap items-center justify-between gap-2">
              <p className="mono-label text-ink-3">{caption(project.preview)}</p>
              <p className="mono-label text-ink-3">{t.project.aiNote}</p>
            </Reveal>
          </div>

          {/* 02 · Project Overview & Metadata */}
          <section aria-labelledby="overview-h" className="mt-10 md:mt-14">
            <TextReveal as="h2" id="overview-h" className="sr-only">
              Project overview
            </TextReveal>
            <dl className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-6">
              {projectFacts(project, t).map(([k, v]) => (
                <div key={k} className="rounded-2xl bg-light p-4 ring-1 ring-hairline">
                  <dt className="mono-label text-ink-3">{k}</dt>
                  <dd className="mono-label mt-1.5 text-ink">{v}</dd>
                </div>
              ))}
            </dl>
          </section>

          {/* 03 · At a Glance (Key Numbers) */}
          <Reveal className="mt-12 md:mt-16">
            <section aria-labelledby="glance-h" className="rounded-3xl bg-deep p-7 text-light md:p-10">
              <p id="glance-h" className="mono-label text-mustard">
                {t.project.glance}
              </p>
              <dl className="mt-6 grid grid-cols-2 gap-6 lg:grid-cols-4">
                {project.metrics.map(m => (
                  <div key={m.label} className="border-t border-white/20 pt-4">
                    <dd className="font-display-tight text-[clamp(2rem,3.6vw,3.25rem)] font-medium text-light">{m.value}</dd>
                    <dt className="mt-2 text-xs text-light/75 md:text-sm">{m.label}</dt>
                  </div>
                ))}
              </dl>
            </section>
          </Reveal>

          {/* 04 · Problem, Insight & Concept */}
          <section aria-labelledby="concept-h" className="mt-14 md:mt-20">
            <p className="mono-label text-oak">{t.project.contextEyebrow}</p>
            <TextReveal as="h2" id="concept-h" className="font-display-tight mt-3 text-[clamp(2rem,4vw,3.25rem)] font-medium">
              Problem, insight &amp; concept
            </TextReveal>
            <Stagger className="mt-8 grid gap-5 lg:grid-cols-3">
              {[
                { label: t.project.challenge, body: project.challenge },
                { label: t.project.insight, body: project.insight },
                { label: t.project.concept, body: project.concept },
              ].map(block => (
                <StaggerItem key={block.label} className="rounded-2xl bg-light p-6 ring-1 ring-hairline md:p-7">
                  <p className="mono-label text-oak">{block.label}</p>
                  <p className="mt-3 text-sm leading-relaxed text-ink-2 md:text-base">{block.body}</p>
                </StaggerItem>
              ))}
            </Stagger>

            {notes && notes.length > 0 && (
              <div className="mt-8 rounded-2xl bg-light px-6 py-2 ring-1 ring-hairline md:px-8">
                <p className="mono-label pt-4 text-ink-3">{t.project.siteNotes}</p>
                {notes.map(note => (
                  <Accordion key={note.title} label={note.title} className="border-b border-hairline last:border-b-0">
                    <p className="pb-4 text-sm leading-relaxed text-ink-2">{note.detail}</p>
                  </Accordion>
                ))}
              </div>
            )}
          </section>

          {/* 05 · Visual Direction, Moodboard & Material / Color System */}
          <section
            aria-labelledby="system-h"
            className="mt-16 grid gap-10 border-t border-hairline pt-14 lg:grid-cols-2 lg:gap-16 md:mt-24 md:pt-20"
          >
            <Reveal>
              <p className="mono-label text-oak">{t.project.visualEyebrow}</p>
              <TextReveal as="h2" id="system-h" className="font-display-tight mt-3 text-[clamp(1.9rem,3.5vw,2.9rem)] font-medium">
                Atmosphere &amp; material palette
              </TextReveal>
              <ul className="mt-6 flex flex-wrap gap-2">
                {project.mood.map(tag => (
                  <li key={tag} className="rounded-full border border-hairline bg-light px-4 py-2 text-xs text-ink md:text-sm">
                    {tag}
                  </li>
                ))}
              </ul>

              <p className="mono-label mt-8 text-ink-3">{t.project.samples}</p>
              <ul className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-2">
                {project.materials.map(([id, backgroundPosition, backgroundSize]) => {
                  const m = c.materials.find(x => x.id === id);
                  if (!m) return null;
                  return (
                    <li key={id} className="overflow-hidden rounded-2xl bg-light ring-1 ring-hairline">
                      <Link href={href(`/materials#${id}`)} className="group block hover:text-oak">
                        <span
                          className="block aspect-[2/1] border-b border-hairline transition-transform duration-700 group-hover:scale-105"
                          aria-hidden
                          style={{ backgroundImage: `url("${crops[project.preview].src}")`, backgroundPosition, backgroundSize }}
                        />
                        <span className="block p-3 text-sm">{m.name}</span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </Reveal>

            <Reveal delay={0.08}>
              <p className="mono-label text-oak">{t.project.colourEyebrow}</p>
              <h3 className="font-display-tight mt-3 text-[clamp(1.9rem,3.5vw,2.9rem)] font-medium">Tonal hierarchy</h3>
              <ul className="mt-6 grid gap-3">
                {project.colorSystem.map(c => (
                  <li key={c.name} className="flex items-center gap-4 rounded-2xl bg-light p-4 ring-1 ring-hairline">
                    <span aria-hidden className="h-12 w-12 shrink-0 rounded-xl ring-1 ring-black/10" style={{ backgroundColor: c.hex }} />
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <span className="font-medium text-ink">{c.name}</span>
                        <span className="mono-label text-ink-3">{c.hex}</span>
                      </div>
                      <p className="mt-0.5 text-sm text-ink-2">{c.role}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </Reveal>
          </section>

          {/* 06 · Spatial Flow & Key Features */}
          <section aria-labelledby="features-h" className="mt-16 border-t border-hairline pt-14 md:mt-24 md:pt-20">
            <p className="mono-label text-oak">{t.project.flowEyebrow}</p>
            <TextReveal as="h2" id="features-h" className="font-display-tight mt-3 text-[clamp(2rem,4vw,3.25rem)] font-medium">
              Key architectural moves
            </TextReveal>
            <Stagger as="ol" className="mt-8 grid gap-5 md:grid-cols-3">
              {project.highlights.map((h, i) => (
                <StaggerItem as="li" key={h.title} className="rounded-2xl bg-plaster/75 p-6 ring-1 ring-hairline md:p-7">
                  <span className="mono-label text-oak">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="mt-4 text-xl font-medium tracking-tight text-ink">{h.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-ink-2">{h.detail}</p>
                </StaggerItem>
              ))}
            </Stagger>
          </section>

          {/* 07 · Spatial details */}
          {project.gallery.length > 1 && (
            <section aria-labelledby="gallery-h" className="mt-16 border-t border-hairline pt-14 md:mt-24 md:pt-20">
              <p className="mono-label text-oak">{t.project.detailsEyebrow}</p>
              <TextReveal as="h2" id="gallery-h" className="font-display-tight mt-3 text-[clamp(2rem,4vw,3.25rem)] font-medium">
                Spatial details
              </TextReveal>
              <Stagger as="ul" className={cn("mt-8 grid grid-cols-2 gap-4 md:gap-5", threeGalleryColumns && "md:grid-cols-3")}>
                {project.gallery.map((id, i) => (
                  <StaggerItem as="li" key={`${id}-${i}`} className={galleryItemSpan(i, project.gallery.length, threeGalleryColumns)}>
                    <CropImage
                      crop={id}
                      alt={caption(id)}
                      sizes={i === 0 ? "(min-width: 1320px) 1240px, 100vw" : "(min-width: 768px) 33vw, 50vw"}
                      className={i === 0 ? "aspect-[16/9] rounded-2xl" : "aspect-[4/3] rounded-2xl"}
                    />
                    <p className="mono-label mt-2 text-ink-3">
                      {String(i + 1).padStart(2, "0")} · {caption(id)}
                    </p>
                  </StaggerItem>
                ))}
              </Stagger>
            </section>
          )}

          {/* 08 · Technical & Acoustic Performance + 09 · Outcome & Impact */}
          <section
            aria-labelledby="tech-h"
            className="mt-16 grid gap-8 border-t border-hairline pt-14 lg:grid-cols-[1.2fr_1fr] md:mt-24 md:pt-20"
          >
            <Reveal>
              <p className="mono-label text-oak">{t.project.engineeringEyebrow}</p>
              <TextReveal as="h2" id="tech-h" className="font-display-tight mt-3 text-[clamp(1.9rem,3.5vw,2.9rem)] font-medium">
                Lighting, acoustics &amp; build detail
              </TextReveal>
              <p className="mt-4 flex flex-wrap items-baseline gap-4">
                <span className="font-display-tight text-3xl text-oak">{project.lighting.temperature}</span>
                <span className="max-w-[44ch] text-sm text-ink-2">{project.lighting.note}</span>
              </p>
              <dl className="mt-6 divide-y divide-hairline border-y border-hairline">
                {project.technical.map(t => (
                  <div key={t.label} className="grid gap-1 py-4 sm:grid-cols-[11rem_1fr] sm:gap-4">
                    <dt className="mono-label text-ink-3">{t.label}</dt>
                    <dd className="text-sm leading-relaxed text-ink-2">{t.value}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>

            <Reveal delay={0.08} className="flex flex-col justify-between rounded-3xl bg-light p-7 ring-1 ring-hairline md:p-9">
              <div>
                <p className="mono-label text-oak">{t.project.outcome}</p>
                <p className="mt-5 font-accent text-[clamp(1.7rem,2.6vw,2.35rem)] leading-snug text-ink">“{project.outcome}”</p>
              </div>
              <div className="mt-8 border-t border-hairline pt-5">
                <p className="mono-label text-ink-3">
                  {fmt(project.durationScope === "build" ? t.project.built : t.project.delivered, {
                    duration: project.duration,
                    location: project.location,
                  })}
                </p>
              </div>
            </Reveal>
          </section>

          {/* 10 · CTA */}
          <Reveal className="mt-16 flex flex-wrap items-center justify-between gap-6 rounded-3xl bg-plaster p-8 md:mt-20 md:p-12">
            <div>
              <p className="mono-label text-oak">{t.project.similar}</p>
              <p className="font-display-tight mt-3 text-3xl font-medium md:text-4xl">Let’s talk about your space.</p>
            </div>
            <Magnetic>
              <Link
                href={href("/contact")}
                className="mono-label inline-flex items-center rounded-full bg-deep px-8 py-4 text-obsidian transition-colors hover:bg-oak"
              >
                {t.project.start}
              </Link>
            </Magnetic>
          </Reveal>
        </article>

        {/* 11 · Previous / Next Project */}
        <nav aria-label={t.project.more} className="border-t border-hairline">
          <div className="mx-auto grid max-w-[1320px] sm:grid-cols-2">
            {[
              { p: prev, label: t.hero.prev, Icon: ArrowLeft },
              { p: next, label: t.hero.next, Icon: ArrowRight },
            ].map(({ p, label, Icon }, i) => (
              <Link
                key={label}
                href={href(`/projects/${p.id}`)}
                className={`group flex items-center gap-5 px-6 py-8 transition-colors hover:bg-plaster md:px-10 ${i ? "border-t border-hairline sm:flex-row-reverse sm:border-l sm:border-t-0 sm:text-right" : ""}`}
              >
                <CropImage crop={p.preview} alt="" sizes="96px" className="h-20 w-24 shrink-0 rounded-xl" />
                <span className="flex-1">
                  <span className={`mono-label flex items-center gap-2 text-ink-2 ${i ? "sm:justify-end" : ""}`}>
                    {i === 0 && <Icon size={14} aria-hidden />}
                    {label}
                    {i === 1 && <Icon size={14} aria-hidden />}
                  </span>
                  <span className="font-display-tight mt-2 block text-2xl font-medium group-hover:text-oak">{p.name}</span>
                </span>
              </Link>
            ))}
          </div>
        </nav>
      </main>
      <Footer />
    </div>
  );
}
