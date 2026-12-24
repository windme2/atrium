import type { Project } from "@/data/studio-content";
import { fmt } from "./config";
import type { Dictionary } from "./dictionaries";

/** The key facts shown in the project overview and the drawer, labelled for the current language. */
export function projectFacts(project: Project, t: Dictionary) {
  const f = t.project.facts;
  return [
    [f.year, String(project.year)],
    [f.type, project.type],
    [f.area, fmt(t.spaces.sqm, { area: project.area })],
    [f.location, project.location],
    [f.lighting, project.lighting.temperature],
    [project.durationScope === "build" ? f.buildTime : f.delivery, project.duration],
  ] as const;
}

/** First sentence of a project concept, for descriptions when no summary is set. */
export const firstSentence = (text: string): string => text.split(". ")[0].replace(/\.$/, "") + ".";
