import { PHOTOS, type Photo } from "./photos";
import type { Route } from "next";

export type TrackId = "individual" | "psychiatry" | "couples" | "lgbtqia";

export interface ServiceTrack {
  id: TrackId;
  letter: "A" | "B" | "C" | "D";
  href: Route;
  name: string;
  navLabel: string;
  /** The shortest label, for filter chips. */
  chip: string;
  audience: string;
  /** Short: cards, the /services chapter and search results. The full text is in data/service-details.ts. */
  summary: string;
  /** A few concerns for the /services chapter, under `focusLabel`. */
  focusLabel: string;
  focusAreas: readonly string[];
  /** A short list for the /services chapter. */
  list: { label: string; items: readonly string[] };
  photo: Photo;
  /**
   * How the service is named in a prefilled WhatsApp message. The chat stays
   * on a phone others may see, so every service is only its letter there.
   */
  messageName: string;
  /**
   * How the service is saved and shown in the portal and its sheets. The
   * bookings sheet stores it in plain text, so it must never reveal a
   * client's identity: LGBTQIA+ support is recorded as "Track D".
   */
  recordName: string;
}

/**
 * ULLIDAM's four services (client content, 30 November 2026:
 * docs/content/2026-11-30-client-content.md). Pre-divorce and divorce support
 * is part of Couple and Relationship Counselling, not a service of its own.
 */
export const SERVICE_TRACKS: readonly ServiceTrack[] = [
  {
    id: "individual",
    letter: "A",
    href: "/services/individual",
    name: "Individual Counselling and Therapy",
    navLabel: "Individual therapy (18+)",
    chip: "Individual",
    audience: "Adults aged 18 and above",
    summary: "One-to-one sessions for adults, from everyday stress to ongoing mental health concerns. We work at your pace.",
    focusLabel: "Everyday concerns",
    focusAreas: ["Stress and burnout", "Emotions", "Self-esteem and identity", "Relationships", "Daily life", "Life changes"],
    list: {
      label: "Mental health concerns, including",
      items: ["Anxiety and fears", "Mood", "Trauma and stress", "Obsessive and repetitive concerns", "Women’s mental health", "Sleep"],
    },
    photo: PHOTOS.individual,
    messageName: "Track A",
    recordName: "Individual Counselling and Therapy",
  },
  {
    id: "psychiatry",
    letter: "B",
    href: "/services/psychiatry",
    name: "Psychiatric Services",
    navLabel: "Psychiatric care",
    chip: "Psychiatry",
    audience: "Adults who need medical evaluation",
    summary: "Assessment, diagnosis and treatment by a psychiatrist. Unhurried consultations, clear explanations and steady follow-up.",
    focusLabel: "What you might be facing",
    focusAreas: ["Depression and low mood", "Anxiety and panic", "Mood changes", "Trauma and stress", "Sleep concerns"],
    list: {
      label: "What we offer",
      items: ["Psychiatric consultation", "Diagnostic evaluation", "Medication management", "Follow-up care"],
    },
    photo: PHOTOS.psychiatry,
    messageName: "Track B",
    recordName: "Psychiatric Services",
  },
  {
    id: "couples",
    letter: "C",
    href: "/services/couples",
    name: "Couple and Relationship Counselling",
    navLabel: "Couples & relationships",
    chip: "Couples",
    audience: "Dating, engaged and married couples",
    summary: "We help you see the pattern between you and explore ways to reconnect or make thoughtful decisions about your relationship.",
    focusLabel: "What you might be facing",
    focusAreas: ["Communication", "Recurring conflict", "Trust", "Family pressures", "Separation and rebuilding"],
    list: {
      label: "What we offer, including",
      items: [
        "Premarital counselling",
        "Marital counselling",
        "Relationship counselling",
        "Cross-cultural and NRI couples",
        "Rebuilding trust and connection",
        "Separation-related decisions",
      ],
    },
    photo: PHOTOS.couples,
    messageName: "Track C",
    recordName: "Couple and Relationship Counselling",
  },
  {
    id: "lgbtqia",
    letter: "D",
    href: "/services/lgbtqia",
    name: "LGBTQIA+ Mental Health",
    navLabel: "LGBTQIA+ support",
    chip: "LGBTQIA+",
    audience: "Sexually and gender-diverse adults, with support for families and partners",
    summary: "Affirming support for sexually and gender-diverse adults, for any concern, whether or not it relates to your identity.",
    focusLabel: "What you might be facing",
    focusAreas: ["Identity and self-acceptance", "Coming out", "Stigma and safety", "Family and relationships", "Gender-related concerns"],
    list: {
      label: "Good to know",
      items: ["Being LGBTQIA+ is not a disorder", "We do not offer conversion therapy", "Support for families and partners"],
    },
    photo: PHOTOS.lgbtqia,
    messageName: "Track D",
    recordName: "Track D",
  },
];

export function getTrack(id: TrackId): ServiceTrack {
  const track = SERVICE_TRACKS.find((candidate) => candidate.id === id);
  if (!track) throw new Error(`Unknown service track: ${id}`);
  return track;
}
