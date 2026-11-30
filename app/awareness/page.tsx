import type { Metadata } from "next";
import type { Route } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { Section, SectionIntro } from "@/components/layout/Section";
import { ClosingCta } from "@/components/sections/ClosingCta";
import { PageHero } from "@/components/sections/PageHero";
import { PHOTOS } from "@/data/photos";
import { STIGMA_PHRASE } from "@/data/site-config";
import { WHATSAPP_MESSAGES } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "Mental Health Awareness & Community Outreach",
  description:
    "Workshops, internships, corporate seminars, psychoeducation and community outreach that make mental health easier to talk about in Kerala and beyond.",
};

const PROGRAMMES: readonly { title: string; description: string; link?: { href: Route; label: string } }[] = [
  {
    title: "Workshops",
    description: "Interactive sessions on stress, emotional health and relationships for colleges, communities and families.",
  },
  {
    title: "Internships",
    description:
      "Our internships give psychology students and trainees an opportunity to connect classroom learning with practical experience in mental health, under appropriate supervision.",
    link: { href: "/internships", label: "See internships" },
  },
  {
    title: "Corporate seminars",
    description: "Practical sessions on burnout, workplace stress and psychological safety for teams and leaders.",
  },
  {
    title: "Psychoeducation",
    description: "Clear, stigma-free resources that explain common conditions and when to seek help.",
  },
  {
    title: "Community outreach",
    description: "Mental health literacy programmes that widen access to care for underserved communities.",
  },
];

export default function AwarenessPage() {
  return (
    <>
      <PageHero
        photo={PHOTOS.awareness}
        eyebrow="Awareness & community outreach"
        title="Making mental health easier to talk about."
        lead="Workshops, internships, seminars and community programmes that replace silence with understanding, in Malayalam and English."
      />

      <Section tone="muted">
        <Container>
          <SectionIntro title="Five ways we bring care to people." />
          <ul className="mt-12 border-t border-line-strong/60 md:mt-14">
            {PROGRAMMES.map((programme) => (
              <li
                key={programme.title}
                className="grid gap-2 border-b border-line-strong/60 py-7 md:grid-cols-[minmax(0,0.8fr)_minmax(0,1.4fr)_10rem] md:items-center md:gap-10 md:py-8"
              >
                <h3 className="font-display text-title text-brand">{programme.title}</h3>
                <p className="max-w-2xl leading-relaxed text-pretty text-ink-2">{programme.description}</p>
                {programme.link ? (
                  <Link
                    href={programme.link.href}
                    className="group inline-flex min-h-11 items-center gap-2 text-sm font-medium text-brand underline decoration-brand/25 underline-offset-4 hover:decoration-brand md:justify-self-end"
                  >
                    {programme.link.label}
                    <ArrowRight className="size-4 transition-transform duration-500 ease-calm group-hover:translate-x-1" />
                  </Link>
                ) : null}
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      <Section>
        <Container>
          <div className="max-w-3xl">
            <p className="font-display text-[1.75rem] leading-relaxed text-brand md:text-4xl md:leading-relaxed">
              &ldquo;{STIGMA_PHRASE.english}&rdquo;
            </p>
            <p className="mt-8 max-w-2xl text-lead text-pretty text-ink-2">
              In Kerala, this question keeps many people from ever asking for help. Every programme we run is designed
              to make that question a little quieter.
            </p>
          </div>
        </Container>
      </Section>

      <ClosingCta
        title="Invite us to your organisation."
        lead="Tell us about your college, workplace or community group, and we will shape a programme around it."
        message={WHATSAPP_MESSAGES.awareness}
        showTherapistsLink={false}
      />
    </>
  );
}
