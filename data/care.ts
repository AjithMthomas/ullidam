import type { Route } from "next";

/**
 * /services: plain-language explanations of the three kinds of care, and the
 * charter objectives that reach beyond one-to-one care
 * (docs/specs/services-redesign.md). Wording stays factual: no outcomes promised.
 */
export const CARE_KINDS: readonly { title: string; body: string; helps?: string }[] = [
  {
    title: "Counselling",
    body: "A safe, confidential space where you can speak freely, feel heard, and explore what is happening in your life. With the guidance of a trained professional, counselling helps you understand your emotions, gain clarity, overcome challenges, and discover healthier ways forward.",
  },
  {
    title: "Psychotherapy",
    body: "A structured, collaborative process in which a trained professional uses psychological methods to help you understand and change patterns in how you think, feel, behave and relate to others. It can support emotional difficulties, mental health conditions, relationship concerns and personal growth. Depending on your needs, evidence-based and evidence-informed approaches may include CBT, EFT, Gestalt, trauma-focused therapy and others.",
  },
  {
    title: "Psychiatric care",
    body: "Care from a medical doctor: assessment, diagnosis, medication when it is needed, and regular follow-up. It often works alongside therapy.",
    helps: "symptoms are severe or long-lasting.",
  },
];

export const BEYOND_THERAPY: readonly { title: string; body: string; href: Route; cta: string }[] = [
  {
    title: "Mental health awareness",
    body: "Workshops, seminars and psychoeducation for colleges, workplaces and communities.",
    href: "/awareness",
    cta: "Awareness programmes",
  },
  {
    title: "Internship and training",
    body: "Supervised practical exposure for psychology students and early-career professionals.",
    href: "/internships",
    cta: "Internships",
  },
  {
    title: "Community outreach",
    body: "Mental health literacy and wider access to care, especially where “what will people think?” keeps people silent.",
    href: "/awareness",
    cta: "Outreach",
  },
];

export const GOOD_TO_KNOW = [
  { label: "Who we see", value: "Adults 18 and over" },
  { label: "Sessions", value: "Video or audio call" },
  { label: "Language", value: "Malayalam, English or a mix" },
  { label: "Privacy", value: "Confidential, no clinic visit" },
] as const;
