"use client";

import Image from "@/components/ui/PhotoImage";
import Link from "next/link";
import type { Route } from "next";
import { useEffect, useRef, useState, type KeyboardEvent, type MouseEvent, type PointerEvent } from "react";
import { ArrowUpRight, MessageCircle, Repeat2, RotateCcw } from "lucide-react";
import { LogoHorizontal } from "@/components/layout/Logo";
import { StatusPulse } from "@/components/ui/StatusPulse";
import type { TrackId } from "@/data/services";
import type { Therapist } from "@/data/therapists";
import { cn } from "@/lib/cn";
import { therapistRequestMessage, whatsappHref } from "@/lib/whatsapp";

/**
 * The therapists as upright cards that turn over (docs/specs/landing-option-one.md):
 * the front introduces them, the back says how they work and how to book.
 *
 * - Mouse: the card turns while the pointer rests on it (after a short pause).
 * - Touch: a tap turns it; tapping the back (not its links) turns it back.
 * - Keyboard: Enter or Space turns it and moves focus to the back; Esc or the
 *   turn-back button returns to the front. The hidden side is inert.
 * - Reduced motion: no turn; the back simply replaces the front.
 * Both faces share one grid cell, so the taller face sets the card's height.
 */
export function FacultyCards({ therapists, highlight = null }: { therapists: Therapist[]; highlight?: TrackId | null }) {
  return (
    <ul className="-mx-7 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-7 px-7 pb-2 [scrollbar-width:none] sm:-mx-8 sm:scroll-px-8 sm:px-8 md:mx-0 md:grid md:grid-cols-2 md:gap-6 md:overflow-visible md:px-0 md:pb-0 xl:grid-cols-4 [&::-webkit-scrollbar]:hidden">
      {therapists.map((therapist) => {
        const matches = highlight === null || therapist.trackFocus.includes(highlight);
        return (
          <li key={therapist.id} className="flex w-[min(78vw,18rem)] shrink-0 snap-start md:w-auto">
            <FlipCard therapist={therapist} dimmed={!matches} />
          </li>
        );
      })}
    </ul>
  );
}

function FlipCard({ therapist, dimmed }: { therapist: Therapist; dimmed: boolean }) {
  const [hovered, setHovered] = useState(false);
  const [toggled, setToggled] = useState(false);
  const flipped = hovered || toggled;
  const hoverTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const lastPointer = useRef("");
  const moveFocus = useRef(false);
  const frontButton = useRef<HTMLButtonElement>(null);
  const backButton = useRef<HTMLButtonElement>(null);
  const firstName = therapist.name.replace(/^Dr\.\s*/, "").split(" ")[0];
  const profileHref = `/therapists/${therapist.slug}` as Route;

  // Keyboard users follow the card: focus lands on whichever side now faces them.
  useEffect(() => {
    if (!moveFocus.current) return;
    moveFocus.current = false;
    // The browser accepts focus on a side only once it has turned to face the visitor,
    // so keep offering it each frame (for up to a second) until it lands.
    const target = toggled ? backButton.current : frontButton.current;
    let frame = 0;
    let tries = 0;
    const offer = () => {
      target?.focus({ preventScroll: true });
      if (document.activeElement !== target && ++tries < 60) frame = requestAnimationFrame(offer);
    };
    offer();
    return () => cancelAnimationFrame(frame);
  }, [toggled]);
  useEffect(() => () => clearTimeout(hoverTimer.current), []);

  const onPointerEnter = (e: PointerEvent) => {
    lastPointer.current = e.pointerType;
    if (e.pointerType !== "mouse") return;
    clearTimeout(hoverTimer.current);
    // A short pause, so sweeping the cursor across the row does not turn every card.
    hoverTimer.current = setTimeout(() => setHovered(true), 180);
  };
  const onPointerLeave = (e: PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    clearTimeout(hoverTimer.current);
    setHovered(false);
  };
  const onPointerDown = (e: PointerEvent) => {
    lastPointer.current = e.pointerType;
  };
  const onFrontClick = (e: MouseEvent) => {
    const keyboard = e.detail === 0;
    // Mouse users turn cards by resting on them; a click must not turn it straight back.
    if (!keyboard && lastPointer.current === "mouse") return;
    moveFocus.current = keyboard;
    setToggled((t) => !t);
  };
  const turnBack = (e: MouseEvent) => {
    moveFocus.current = e.detail === 0;
    setToggled(false);
    setHovered(false);
  };
  const onBackKey = (e: KeyboardEvent) => {
    if (e.key !== "Escape" || !toggled) return;
    e.preventDefault();
    moveFocus.current = true;
    setToggled(false);
  };
  // On touch screens, tapping the back (anywhere but its links) turns the card back.
  const onBackClick = (e: MouseEvent) => {
    if (lastPointer.current === "mouse" || !toggled) return;
    if ((e.target as HTMLElement).closest("a, button")) return;
    setToggled(false);
  };

  return (
    <div
      data-flipped={flipped}
      // Turned by hover, the back waits until it faces the visitor before taking clicks (globals.css).
      data-turn={toggled ? "chosen" : "hover"}
      onPointerEnter={onPointerEnter}
      onPointerLeave={onPointerLeave}
      onPointerDown={onPointerDown}
      className="flip-card w-full"
    >
      <div className="flip-inner h-full">
        {/* ---------------- Front ---------------- */}
        <div
          inert={flipped}
          className="flip-front relative flex flex-col rounded-[1.75rem] border border-line bg-surface-raised p-5 shadow-card"
        >
          <div className="flex items-center justify-between">
            <LogoHorizontal className="h-6" />
            <span className="text-[0.6875rem] font-medium tracking-[0.14em] text-ink-3 uppercase">Therapist</span>
          </div>

          <div
            className={cn(
              "relative mx-auto mt-5 aspect-[4/5] w-[64%] overflow-hidden rounded-t-full rounded-b-2xl bg-brand-mist transition-[opacity,filter] duration-500 ease-calm",
              dimmed && "opacity-45 grayscale",
            )}
          >
            <Image src={therapist.image} alt={`Portrait of ${therapist.name}`} fill sizes="200px" className="object-cover object-top" />
          </div>

          <div className="mt-5 text-center">
            <h3 className="font-display text-[1.3125rem] leading-tight text-brand">{therapist.name}</h3>
            <p className="mx-auto mt-1.5 max-w-[15rem] text-[0.8125rem] leading-snug text-ink-3">{therapist.title}</p>
            <StatusPulse status={therapist.availabilityStatus} label={therapist.nextAvailableText} className="mt-3 text-[0.8125rem] text-ink-2" />
            {dimmed ? <p className="sr-only">Does not offer the service you chose.</p> : null}
          </div>

          <div className="mt-auto flex items-center justify-between gap-3 border-t border-line pt-4 text-[0.75rem] text-ink-3">
            <span>
              Reg. no. <span className="font-medium text-ink-2 tabular-nums">{therapist.license}</span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Repeat2 className="size-3.5" />
              <span className="hidden [@media(hover:hover)]:inline">Hover to turn</span>
              <span className="[@media(hover:hover)]:hidden">Tap to turn</span>
            </span>
          </div>

          <button
            ref={frontButton}
            type="button"
            onClick={onFrontClick}
            aria-expanded={flipped}
            aria-label={`Turn over ${therapist.name}'s card: how they work, languages and booking`}
            className="absolute inset-0 rounded-[1.75rem] focus-visible:outline-offset-4"
          />
        </div>

        {/* ---------------- Back ---------------- */}
        <div
          inert={!flipped}
          onKeyDown={onBackKey}
          onClick={onBackClick}
          className="flip-back flex flex-col rounded-[1.75rem] bg-brand p-5 text-on-brand shadow-card"
        >
          <div className="flex items-start justify-between gap-3">
            <p className="font-display text-lg leading-tight">{therapist.name}</p>
            <button
              ref={backButton}
              type="button"
              onClick={turnBack}
              aria-label="Turn the card back over"
              className="-mt-1 -mr-1 inline-flex size-11 shrink-0 items-center justify-center rounded-full border border-on-brand/25 text-on-brand-muted transition-colors hover:text-on-brand"
            >
              <RotateCcw className="size-4" />
            </button>
          </div>

          <p className="mt-4 text-[0.6875rem] font-semibold tracking-[0.18em] text-accent-on-dark uppercase">How I work</p>
          <p className="mt-2 font-display text-[0.9375rem] leading-snug">&ldquo;{therapist.approach}&rdquo;</p>

          <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Specialties">
            {therapist.specialties.slice(0, 3).map((specialty) => (
              <li key={specialty} className="rounded-full border border-on-brand/20 px-2.5 py-1 text-[0.75rem] text-on-brand-muted">
                {specialty}
              </li>
            ))}
          </ul>
          <p className="mt-3 text-[0.8125rem] text-on-brand-muted">{therapist.languages.join(" · ")}</p>

          <div className="mt-auto grid gap-2 pt-5">
            <a
              href={whatsappHref(therapistRequestMessage(therapist.name))}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-canvas text-sm font-medium text-brand transition-colors hover:bg-canvas-muted"
            >
              <MessageCircle className="size-4" />
              Request a session
            </a>
            <Link
              href={profileHref}
              className="inline-flex h-11 items-center justify-center gap-1.5 rounded-full border border-on-brand/30 text-sm font-medium text-on-brand transition-colors hover:border-on-brand/60"
            >
              Meet {firstName}
              <ArrowUpRight className="size-4" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
