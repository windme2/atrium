import Link from "next/link";
import { Accordion } from "./Accordion";
import { CropImage } from "./CropImage";
import { designNotes } from "@/data/design-notes";
import { crops, materials, type Project } from "@/data/studio-content";
import { localizePath, type Locale } from "@/i18n/config";
import { cn, galleryCols, galleryItemSpan } from "@/lib/utils";

interface ProjectBodyProps {
  project: Project;
  lang: Locale;
  /** Heading tag for section labels; follows the title level of the host. */
  heading?: "h2" | "h3";
  /** Called before following an internal link (e.g. to close a drawer). */
  onNavigate?: () => void;
  /** Wide layout used on the full project page. */
  wide?: boolean;
}

export function projectFacts(project: Project) {
  return [
    ["YEAR", String(project.year)],
    ["TYPE", project.type],
    ["AREA", `${project.area} SQM`],
    ["LOCATION", project.location],
    ["LIGHTING", project.lighting.temperature],
    [project.durationScope === "build" ? "BUILD TIME" : "DELIVERY", project.duration],
  ] as const;
}

/** Specification, concept, palette, lighting and gallery for a project. */
export function ProjectBody({ project, lang, heading: H = "h3", onNavigate, wide = false }: ProjectBodyProps) {
  const notes = designNotes[project.preview];
  const threeGalleryColumns = wide && galleryCols(project.gallery.length - 1) === 3;
  return (
    <>
      <p className="mono-label mt-3 text-ink-2">AI concept visualisation</p>
      <dl className={cn("mt-8 grid grid-cols-2 gap-2 sm:grid-cols-3", wide && "lg:grid-cols-6")}>
        {projectFacts(project).map(([k, v]) => (
          <div key={k} className="rounded-2xl bg-light p-4 ring-1 ring-hairline">
            <dt className="mono-label text-ink-3">{k}</dt>
            <dd className="mono-label mt-1 text-ink">{v}</dd>
          </div>
        ))}
      </dl>

      <div className={cn(wide && "mt-4 grid gap-x-16 lg:grid-cols-[1.1fr_1fr]")}>
        <div>
          <H className="mono-label mt-12 text-ink-3">SPACE CONCEPT</H>
          <p className={cn("mt-3 max-w-[60ch] text-ink-2", wide && "text-lg leading-relaxed")}>{project.concept}</p>

          {notes?.map(note => (
            <Accordion key={note.title} label={note.title} className="mt-3 border-b border-hairline">
              <p className="pb-4 text-sm leading-relaxed text-ink-2">{note.detail}</p>
            </Accordion>
          ))}
        </div>

        <div>
          <H className="mono-label mt-12 text-ink-3">MATERIAL PALETTE</H>
          <ul className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4">
            {project.materials.map(([id, backgroundPosition, backgroundSize]) => {
              const m = materials.find(x => x.id === id);
              if (!m) return null;
              return (
                <li key={id} className="overflow-hidden rounded-2xl bg-light ring-1 ring-hairline">
                  <Link href={localizePath(lang, `/materials#${id}`)} onClick={onNavigate} className="block hover:text-oak">
                    <span
                      className="block aspect-[2/1] border-b border-hairline"
                      aria-hidden
                      style={{ backgroundImage: `url("${crops[project.preview].src}")`, backgroundPosition, backgroundSize }}
                    />
                    <span className="block p-3 text-sm">{m.name}</span>
                  </Link>
                </li>
              );
            })}
          </ul>

          <H className="mono-label mt-12 text-ink-3">LIGHTING TEMPERATURE</H>
          <p className="mt-3 flex items-baseline gap-4">
            <span className="font-display-tight text-3xl text-oak">{project.lighting.temperature}</span>
            <span className="max-w-[44ch] text-sm text-ink-2">{project.lighting.note}</span>
          </p>
        </div>
      </div>

      {project.gallery.length > 1 && (
        <>
          <H className="mono-label mt-12 text-ink-3">DETAILS</H>
          <ul className={cn("mt-4 grid grid-cols-2 gap-3", wide && "md:gap-5", threeGalleryColumns && "md:grid-cols-3")}>
            {project.gallery.map((id, i) => (
              <li key={`${id}-${i}`} className={galleryItemSpan(i, project.gallery.length, threeGalleryColumns)}>
                <CropImage
                  crop={id}
                  sizes={
                    wide
                      ? i === 0
                        ? "(min-width: 1320px) 1240px, 100vw"
                        : "(min-width: 768px) 33vw, 50vw"
                      : "(min-width: 760px) 340px, 50vw"
                  }
                  className={i === 0 ? "aspect-[16/9] rounded-2xl" : "aspect-[4/3] rounded-2xl"}
                />
                <p className="mono-label mt-2 text-ink-3">
                  {String(i + 1).padStart(2, "0")} · {crops[id].caption}
                </p>
              </li>
            ))}
          </ul>
        </>
      )}
    </>
  );
}
