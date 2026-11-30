import { LifeBuoy, MessageCircle } from "lucide-react";
import { FacultyGrid } from "@/components/cinematic/FacultyGrid";
import { Container } from "@/components/layout/Container";
import { Section, type SectionTone } from "@/components/layout/Section";
import { ButtonExternalLink, buttonStyles } from "@/components/ui/Button";
import { SERVICE_DETAILS, type ServiceDetails } from "@/data/service-details";
import { getTrack, type TrackId } from "@/data/services";
import { therapistsForTrack } from "@/data/therapists";
import { curly } from "@/lib/prose";
import { trackRequestMessage, whatsappHref } from "@/lib/whatsapp";
import { ClosingCta } from "./ClosingCta";
import { ConcernList } from "./ConcernList";
import { PageHero } from "./PageHero";

/**
 * The four service pages (docs/specs/identity-and-content.md), one layout
 * driven by data/service-details.ts. Short blocks stay open; long clinical
 * lists open one topic at a time; safety text and statements are never hidden.
 */
export function TrackPage({ id }: { id: TrackId }) {
  const track = getTrack(id);
  const details = SERVICE_DETAILS[id];
  const therapists = therapistsForTrack(id);
  const message = trackRequestMessage(track.messageName);

  // Sections alternate ground, whichever of them this service has.
  let index = 0;
  const tone = (): SectionTone => (index++ % 2 === 0 ? "muted" : "canvas");

  return (
    <>
      <PageHero photo={track.photo} title={track.name} lead={curly(details.lead)}>
        <div className="flex flex-wrap gap-3">
          <ButtonExternalLink href={whatsappHref(message)} size="lg">
            <MessageCircle />
            Message our coordinator
          </ButtonExternalLink>
          <a href="#concerns" className={buttonStyles({ variant: "secondary", size: "lg" })}>
            What we help with
          </a>
        </div>
        <p className="mt-6 text-sm text-ink-3">{track.audience}</p>
      </PageHero>

      {details.statements ? (
        <Section tone="brand" data-header-tone="dark" className="py-14 sm:py-16 md:py-20 lg:py-24 xl:py-24">
          <Container className="grid gap-6 lg:grid-cols-2 lg:items-center lg:gap-16">
            <h2 className="font-display text-headline text-balance">{details.statements.lead}</h2>
            <div className="grid max-w-xl gap-4 text-lead text-pretty text-on-brand-muted">
              {details.statements.rest.map((line) => (
                <p key={line}>{curly(line)}</p>
              ))}
            </div>
          </Container>
        </Section>
      ) : null}

      {details.about ? (
        <Section tone={tone()} className={COMPACT}>
          <Container className="grid gap-6 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16">
            <h2 className="font-display text-headline text-balance text-brand">{details.about.title}</h2>
            <div className="grid max-w-2xl gap-5 text-lead text-pretty text-ink-2">
              {details.about.paragraphs.map((paragraph) => (
                <p key={paragraph}>{curly(paragraph)}</p>
              ))}
            </div>
          </Container>
        </Section>
      ) : null}

      {details.everyday ? (
        <Section tone={tone()} className={COMPACT}>
          <Container>
            <h2 className="font-display text-headline text-balance text-brand">{details.everyday.title}</h2>
            <dl className="mt-10 grid gap-x-12 gap-y-9 sm:grid-cols-2 md:mt-12 lg:grid-cols-3">
              {details.everyday.items.map((item) => (
                <div key={item.label} className="border-t border-line-strong/60 pt-5">
                  <dt className="font-display text-lg leading-snug text-brand">{item.label}</dt>
                  <dd className="mt-2 leading-relaxed text-pretty text-ink-2 first-letter:uppercase">{curly(item.text)}</dd>
                </div>
              ))}
            </dl>
          </Container>
        </Section>
      ) : null}

      <Section id="concerns" tone={tone()} className={`scroll-mt-20 ${COMPACT}`}>
        <Container>
          <h2 className="font-display text-headline text-balance text-brand">{details.concerns.title}</h2>
          <p className="mt-4 max-w-2xl text-lead text-pretty text-ink-2">{details.concerns.lead}</p>
          <div className="mt-10 md:mt-12">
            <ConcernList items={details.concerns.items} />
          </div>
          {details.urgent ? <UrgentHelp lines={details.urgent} /> : null}
        </Container>
      </Section>

      {details.offers ? <Offers offers={details.offers} tone={tone()} /> : null}

      <Section tone={tone()} className={COMPACT}>
        <Container>
          {therapists.length ? (
            <>
              <h2 className="font-display text-headline text-balance text-brand">
                {therapists.length === 1 ? "The specialist for this service" : "The specialists for this service"}
              </h2>
              <div className="mt-10 md:mt-12">
                <FacultyGrid therapists={therapists} columns={2} />
              </div>
            </>
          ) : (
            <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-center lg:gap-16">
              <div className="max-w-2xl">
                <h2 className="font-display text-headline text-balance text-brand">Finding the right therapist</h2>
                <p className="mt-4 text-lead text-pretty text-ink-2">
                  Our coordinator will match you with the right therapist, in confidence. Share only what you are comfortable sharing.
                </p>
              </div>
              <ButtonExternalLink href={whatsappHref(message)} size="lg" className="justify-self-start">
                <MessageCircle />
                Ask to be matched
              </ButtonExternalLink>
            </div>
          )}
        </Container>
      </Section>

      <ClosingCta
        tone={tone()}
        message={message}
        lead={id === "lgbtqia" ? "Come as you are. Share only what you are comfortable sharing." : undefined}
        showTherapistsLink={therapists.length > 0}
      />
    </>
  );
}

const COMPACT = "py-16 sm:py-20 md:py-24 lg:py-28 xl:py-28";

/** Warning signs, always in view, with the way to help beside them. */
function UrgentHelp({ lines }: { lines: readonly string[] }) {
  const [first, ...rest] = lines;
  return (
    <aside aria-labelledby="urgent-help" className="mt-12 rounded-[1.75rem] bg-surface-raised p-7 ring-1 ring-danger/30 sm:p-8 md:mt-14">
      <div className="grid gap-5 md:grid-cols-[auto_minmax(0,1fr)_auto] md:items-center md:gap-8">
        <LifeBuoy className="size-7 text-danger" />
        <div className="max-w-2xl">
          <h3 id="urgent-help" className="font-medium text-ink-1">
            When help cannot wait
          </h3>
          <p className="mt-2 leading-relaxed text-pretty text-ink-2">{first}</p>
          {rest.length ? (
            <ul className="mt-3 grid gap-2 leading-relaxed text-pretty text-ink-2">
              {rest.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
          ) : null}
        </div>
        <a href="#crisis-lines" className={buttonStyles({ variant: "secondary", className: "justify-self-start" })}>
          See crisis lines
        </a>
      </div>
    </aside>
  );
}

function Offers({ offers, tone }: { offers: NonNullable<ServiceDetails["offers"]>; tone: SectionTone }) {
  const described = offers.items.some((item) => item.text);
  return (
    <Section tone={tone} className={COMPACT}>
      <Container>
        <h2 className="font-display text-headline text-balance text-brand">{offers.title}</h2>
        {described ? (
          <dl className="mt-10 border-t border-line-strong/60 md:mt-12">
            {offers.items.map((item) => (
              <div
                key={item.title}
                className="grid gap-1.5 border-b border-line-strong/60 py-6 md:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] md:gap-12"
              >
                <dt className="font-display text-lg leading-snug text-brand">{item.title}</dt>
                <dd className="max-w-2xl leading-relaxed text-pretty text-ink-2 first-letter:uppercase">{curly(item.text ?? "")}</dd>
              </div>
            ))}
          </dl>
        ) : (
          <ul className="mt-10 grid gap-x-12 border-t border-line-strong/60 sm:grid-cols-2 sm:border-t-0 md:mt-12 lg:grid-cols-3">
            {offers.items.map((item) => (
              <li key={item.title} className="border-b border-line-strong/60 py-5 leading-snug text-pretty text-ink-1 sm:border-t sm:border-b-0">
                {item.title}
              </li>
            ))}
          </ul>
        )}
        {offers.note ? (
          <p className="mt-10 max-w-2xl leading-relaxed text-pretty text-ink-2">
            <span className="font-medium text-ink-1">{curly(offers.note.lead)}</span> {curly(offers.note.rest)}
          </p>
        ) : null}
      </Container>
    </Section>
  );
}
