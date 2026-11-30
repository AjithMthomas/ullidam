# Spec: brand identity on the site, and the 30 November content

Requested by the client on 2026-11-30. Wording: `docs/content/2026-11-30-client-content.md` (verbatim source). Brand colours are already applied (`theme.ts`).

## A. Identity
1. **Logo.** Exact vectors cut from the identity PDF (pages 3 and 4), kept in one file, `components/layout/logo-paths.ts`, so the designer's final file replaces that file only.
   - Horizontal lockup: header, mobile menu, portal, ID cards. Stacked lockup with tagline: footer, link preview. Mark alone: browser icon, app icon, NRI phone avatar, small portal spots.
   - The mark is Vital Leaf; the wordmark is black on light and pale on dark (page 4). Clear space of at least the height of the U. Over the film photograph, use the single-colour light version if Vital Leaf is not clear enough.
2. **Tagline** "A space to be you.": footer and link previews. The homepage headline is unchanged.
3. **Pattern** (page 13): one quiet band at the top of the footer and one on the portal sign-in. Static, decorative, hidden from screen readers, never under text.
4. **Link preview** 1200 x 630 for the whole site: stacked logo on Deep Forest with the pattern band. `/diaspora` keeps its own words, with the logo. The image address must work on the live domain (Vercel's production URL when NEXT_PUBLIC_APP_URL is unset).

## B. Social rail on phones
Never covers text or controls at 360, 390 and 768 wide. Stays fixed at the middle of the right edge, always visible. Approach: a slimmer rail with taller targets, and a phone gutter at least as wide as the rail.

## C. Services
Four services: Individual (A), Psychiatric (B), Couple and Relationship (C), **LGBTQIA+ Mental Health (D)**. Pre-divorce and divorce is part of C.
- `/services/divorce` redirects to `/services/couples#separation`.
- **`/services`**: the three kinds of care use the client's text in full (2 to 3 sentences each). "Often helps when" appears only under Psychiatric care. Each service chapter stays short: summary, a few pills, a short list, and a button to its own page.
- **Own page per service**: hero with a one or two sentence lead; the remaining intro sentences in a short "About" block; concerns as a read-more list (native details: the title is visible, the detail opens; two columns on desktop, one on phones); what we offer; notes; therapists; closing.
  - Individual: the six Everyday Concerns are open on the page. The 14 Mental Health Concerns groups are the read-more list. Inside a group, plain words come first with the clinical name beside them.
  - Couples: 14 concerns. "Separation and rebuilding" is open by default and is the `#separation` target. 9 offerings.
  - Psychiatry: 15 concerns, 4 offerings with descriptions, the medication note always visible.
  - LGBTQIA+: 9 areas. "Being LGBTQIA+ is not a disorder" and the no-conversion-therapy statement are always visible, never inside read-more, and so is the privacy limit ("A person's identity is not shared...").
- **Removed on purpose**: the old divorce service's Before / During / After steps. The client's separation wording replaces them.
- **Confidentiality**: the FAQ, guide and NRI answers add "or where the law requires it", to match the client's own limit.
- **Safety, always visible, never only inside read-more**: Individual (postpartum psychosis is a medical emergency; delirium needs urgent medical care; self-harm and suicide), Psychiatry and LGBTQIA+: a short box that gives the emergency number for medical emergencies and links to the crisis lines.
- **Privacy** (after review): prefilled WhatsApp text names every service only by letter ("Track A" to "Track D"), because the chat stays on a phone others may see. The portal and its sheets record service D as "Track D" (the bookings sheet is plain text), and the track hides with "Hide names".
- **Therapists**: no therapist is listed under D until the client says who. Pages, quiz and chips must handle a service with no therapist ("Our coordinator will match you").
- **Quiz**: "Separation or divorce" merges into the relationship answer. A new answer, "Identity, sexuality or gender", leads to D. Still four answers.
- **Portal**: track lists come from the same data. A client whose stored track is no longer offered must keep it when their details are edited.
- Everywhere else that treats divorce as a service: footer, chips, home cards, metadata, therapist sample bio, objectives.

## D. Awareness
Five programmes: Workshops, **Internships**, Corporate seminars, Psychoeducation, Community outreach. Shown as rows (title, text, link where there is one) so five sit neatly. Internships links to `/internships`.

## E. Careers
The seven roles replace the five. Two headings keep the client's order: "Care team" (first three) and "Practice team" (last four). Meta line as supplied; experience only where given. The intro, metadata and the general WhatsApp message no longer say every role is clinical or online.

## Rules
Zero-Price, Zero-Emoji, English-only, "therapist" (not "clinician"), colours from theme.ts only, 44 px targets except the rail (the client asked for it small), AA text, reduced motion, phones equal priority.

## Acceptance
1. Every phrase of the source appears on its page (automated check on the rendered HTML), allowing shortenings on `/services` and the home cards only.
2. No "divorce" service left in navigation; the redirect works.
3. Rail check passes at 360, 390 and 768: zero intersections with text or controls, on every public page.
4. No horizontal scroll at 360, 390, 768 and 1440.
5. The logo appears in all listed places; no doorway mark left.
6. Type check, lint, tests and build pass.
