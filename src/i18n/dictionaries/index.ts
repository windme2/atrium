import type { Locale } from "../config";
import { en, type Dictionary } from "./en";
import { th } from "./th";

export type { Dictionary };
const dictionaries: Record<Locale, Dictionary> = { en, th };
export const getDictionary = (lang: Locale): Dictionary => dictionaries[lang];
