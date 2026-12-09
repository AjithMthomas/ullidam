"use client";

import { useState } from "react";
import { FacultyCards } from "./FacultyCards";
import { Container } from "@/components/layout/Container";
import { SERVICE_TRACKS, type TrackId } from "@/data/services";
import type { Therapist } from "@/data/therapists";
import { cn } from "@/lib/cn";

/** Service chips that light up the matching therapist cards; the others dim. */
export function FacultyBrowser({ therapists }: { therapists: Therapist[] }) {
  const [track, setTrack] = useState<TrackId | null>(null);
  // Only services with a therapist on the rope: any other chip would dim every card.
  const chips = SERVICE_TRACKS.filter(({ id }) => therapists.some((t) => t.trackFocus.includes(id)));

  return (
    <>
      <Container>
        <div role="group" aria-label="Highlight therapists by type of care" className="mt-10 flex flex-wrap gap-2">
          {chips.map((chip) => {
            const on = track === chip.id;
            return (
              <button
                key={chip.id}
                type="button"
                aria-pressed={on}
                onClick={() => setTrack(on ? null : chip.id)}
                className={cn(
                  "inline-flex h-11 items-center rounded-full border px-5 text-sm font-medium transition-[background-color,border-color,color,transform] duration-300 ease-calm motion-safe:active:scale-[0.97]",
                  on
                    ? "border-brand bg-brand text-on-brand"
                    : "border-line-strong bg-surface-raised text-ink-2 hover:border-brand/40 hover:text-brand",
                )}
              >
                {chip.chip}
              </button>
            );
          })}
        </div>
      </Container>
      <Container className="mt-8 md:mt-10">
        {/* Says what the filter did, for people who cannot see the cards dim. */}
        <p aria-live="polite" className="sr-only">
          {track
            ? `${therapists.filter((t) => t.trackFocus.includes(track)).length} of ${therapists.length} therapists offer this service.`
            : ""}
        </p>
        <FacultyCards therapists={therapists} highlight={track} />
      </Container>
    </>
  );
}
