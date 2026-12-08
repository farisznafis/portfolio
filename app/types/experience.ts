/**
 * Experience / education / capabilities domain types.
 *
 * Mirrors the future `experiences`, `education` and `recognitions` tables,
 * with localized text stored per locale (project_translations-style).
 */
import type { LocalizedText } from "./common";

/** A photo from that chapter, served from public/. */
export type MomentPhoto = {
  src: string;
  alt: LocalizedText;
};

export type ExperienceItem = {
  /** Stable identifier — becomes a UUID in Supabase. */
  id: string;
  year: string;
  period: string;
  current: boolean;
  company: string;
  role: LocalizedText;
  summary: LocalizedText;
  points: LocalizedText[];
  stack: string[];
  photos?: MomentPhoto[];
};

export type EducationItem = {
  school: string;
  program: LocalizedText;
  meta: string;
  photos?: MomentPhoto[];
};

export type CapabilityGroup = {
  title: LocalizedText;
  skills: LocalizedText[];
};
export type LeadershipItem = {
  id: string;
  organisation: string;
  location: LocalizedText;
  period: string;
  role: LocalizedText;
  unit?: LocalizedText;
  points: LocalizedText[];
  /** Internal route to a related case study. */
  href?: string;
};

export type RecognitionItem = {
  title: LocalizedText;
  meta?: LocalizedText;
  points?: LocalizedText[];
};

export type LanguageItem = {
  name: LocalizedText;
  level: LocalizedText;
};
