import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { Section, SectionIntro } from "@/components/layout/Section";
import { ClosingCta } from "@/components/sections/ClosingCta";
import { OpeningsList } from "@/components/sections/OpeningsList";
import { Pill } from "@/components/ui/Pill";
import { OPENING_GROUPS } from "@/data/careers";
import { WHATSAPP_MESSAGES } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "Careers",
  description:
    "Open roles at Ullidam: psychiatry, psychology, client care, marketing, web development and content. Full-time, part-time or freelance, hybrid.",
};

const VALUES = ["Ethical practice", "Evidence-informed care", "Cultural humility", "Steady supervision"];

/** A short heading, then the open roles straight away. */
export default function CareersPage() {
  return (
    <>
      <Section className="pt-28 pb-16 sm:pt-32 md:pb-20 lg:pt-36 lg:pb-24">
        <Container className="max-w-5xl">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl motion-safe:animate-rise">
              <h1 className="font-display text-headline text-balance text-brand">Join a small team that takes care seriously.</h1>
              <p className="mt-4 text-pretty text-ink-2 md:text-lg">
                We are looking for people to care for our clients, and people to help us reach and support them. Every role is hybrid, and can be
                full-time, part-time or freelance.
              </p>
            </div>
            <Link
              href="/internships"
              className="group inline-flex min-h-11 shrink-0 items-center gap-2 self-start text-sm font-medium text-brand underline decoration-brand/25 underline-offset-4 transition-colors duration-300 hover:decoration-brand lg:self-end"
            >
              Psychology student? See internships
              <ArrowRight className="size-4 transition-transform duration-500 ease-calm group-hover:translate-x-1" />
            </Link>
          </div>

          <div className="mt-10 lg:mt-12">
            {OPENING_GROUPS.map((group) => (
              <section key={group.title} aria-label={group.title} className="mt-12 first:mt-0">
                <h2 className="font-display text-title text-brand">{group.title}</h2>
                <div className="mt-5">
                  <OpeningsList openings={group.openings} />
                </div>
              </section>
            ))}
          </div>
        </Container>
      </Section>

      <Section tone="muted">
        <Container className="max-w-5xl">
          <SectionIntro
            title="The standards we hold each other to."
            lead="Our clients arrive at vulnerable moments. Everything about how we work is shaped by that responsibility."
          />
          <ul className="mt-10 flex flex-wrap gap-2.5">
            {VALUES.map((value) => (
              <li key={value}>
                <Pill tone="brand">{value}</Pill>
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      <ClosingCta
        tone="canvas"
        title="Don't see your role?"
        lead="Send our coordinator a short note about your training and experience, and we will be in touch."
        message={WHATSAPP_MESSAGES.careers}
        showTherapistsLink={false}
      />
    </>
  );
}
