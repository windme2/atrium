import { designNotes as englishDesignNotes } from "@/data/design-notes";
import {
  brand,
  commission,
  disciplines,
  engagementModels,
  faq,
  materials,
  processSteps,
  projects,
  sections,
  studio,
  type CropId,
  type Discipline,
  type FaqItem,
  type Material,
  type ProcessStep,
  type Project,
} from "@/data/studio-content";
import { thDesignNotes, thProjects } from "@/data/projects.th";
import {
  thCaptions,
  thCommission,
  thDisciplines,
  thEngagementModels,
  thFaq,
  thMaterials,
  thProcessSteps,
  thSections,
  thStudio,
} from "@/data/content.th";
import type { Locale } from "./config";
import { th as thDictionary } from "./dictionaries/th";

export type DesignNotes = typeof englishDesignNotes;

type Studio = {
  eyebrow: string;
  heading: string;
  intro: string;
  stats: readonly { value: string; label: string }[];
  principles: readonly { title: string; body: string }[];
  craft: readonly { title: string; location: string; detail: string }[];
  recognition: readonly { year: string; award: string; category: string; project: string }[];
  offices: readonly { city: string; address: readonly string[]; note: string }[];
  sectors: readonly string[];
};

/** Long-form copy for one language. Project and legal copy are still English-only (see phase notes in the README). */
export interface Content {
  materials: readonly Material[];
  disciplines: readonly Discipline[];
  engagementModels: readonly { label: string; detail: string }[];
  processSteps: readonly ProcessStep[];
  faq: readonly FaqItem[];
  commission: { eyebrow: string; headline: string; projectTypes: readonly string[] };
  sections: Record<"spaces" | "materials" | "disciplines" | "process", { eyebrow: string; heading: string }>;
  studio: Studio;
  projects: readonly Project[];
  designNotes: DesignNotes;
  /** Localized captions / alt text by crop id; anything missing falls back to the English caption. */
  captions: Partial<Record<CropId, string>>;
}

const english: Content = {
  materials,
  disciplines,
  engagementModels,
  processSteps,
  faq,
  commission,
  sections,
  studio,
  projects,
  designNotes: englishDesignNotes,
  captions: {},
};

/** Headings, titles and names stay English on Thai pages; only descriptive copy is translated. */
const thai: Content = {
  materials: materials.map(m => ({ ...m, ...thMaterials[m.id] })),
  disciplines: disciplines.map(d => ({ ...d, ...thDisciplines[d.id] })),
  engagementModels: thEngagementModels,
  processSteps: processSteps.map((step, i) => ({ ...step, ...thProcessSteps[i] })),
  faq: thFaq(Boolean(brand.inquiryEndpoint), thDictionary.responseSla, thDictionary.hours),
  commission: { ...commission, eyebrow: thCommission.eyebrow, projectTypes: thCommission.projectTypes },
  sections: {
    spaces: { ...sections.spaces, eyebrow: thSections.spaces.eyebrow },
    materials: { ...sections.materials, eyebrow: thSections.materials.eyebrow },
    disciplines: { ...sections.disciplines, eyebrow: thSections.disciplines.eyebrow },
    process: { ...sections.process, eyebrow: thSections.process.eyebrow },
  },
  studio: {
    eyebrow: thStudio.eyebrow,
    heading: studio.heading,
    intro: thStudio.intro,
    stats: studio.stats.map((s, i) => ({ value: s.value, label: thStudio.statLabels[i] })),
    principles: studio.principles.map((p, i) => ({ title: p.title, body: thStudio.principles[i].body })),
    craft: studio.craft.map((item, i) => ({ title: item.title, ...thStudio.craft[i] })),
    recognition: studio.recognition,
    offices: studio.offices.map(o => ({ city: o.city, address: thStudio.officeAddress, note: thStudio.officeNote })),
    sectors: thStudio.sectors,
  },
  projects: projects.map(p => {
    const th = thProjects[p.id];
    if (!th) return p;
    return {
      ...p,
      summary: th.summary,
      concept: th.concept,
      challenge: th.challenge,
      insight: th.insight,
      metrics: th.metrics,
      mood: th.mood,
      colorSystem: p.colorSystem.map((c, i) => ({ ...c, role: th.colorRoles[i] ?? c.role })),
      highlights: p.highlights.map((h, i) => ({ title: h.title, detail: th.highlights[i] ?? h.detail })),
      technical: th.technical,
      outcome: th.outcome,
      lighting: { ...p.lighting, note: th.lightingNote },
      duration: th.duration,
    };
  }),
  designNotes: Object.fromEntries(
    Object.entries(englishDesignNotes).map(([crop, notes]) => [
      crop,
      notes.map((note, i) => ({ ...note, detail: thDesignNotes[crop as CropId]?.[i] ?? note.detail })),
    ]),
  ) as DesignNotes,
  captions: thCaptions,
};

const byLocale: Record<Locale, Content> = { en: english, th: thai };

export const getContent = (lang: Locale): Content => byLocale[lang];
