import {
  brand,
  commission,
  disciplines,
  engagementModels,
  faq,
  materials,
  processSteps,
  sections,
  studio,
  type CropId,
  type Discipline,
  type FaqItem,
  type Material,
  type ProcessStep,
} from "@/data/studio-content";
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
  /** Localized captions / alt text by crop id; anything missing falls back to the English caption. */
  captions: Partial<Record<CropId, string>>;
}

const english: Content = { materials, disciplines, engagementModels, processSteps, faq, commission, sections, studio, captions: {} };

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
  captions: thCaptions,
};

const byLocale: Record<Locale, Content> = { en: english, th: thai };

export const getContent = (lang: Locale): Content => byLocale[lang];
