# Spec: new landing ("Restorative Posture", option one), official logos, Fraunces, flip cards

Requested by the client on 2026-12-09. Sources (not in the repo): `F:\Downloads\Ullidam_Landing_Page.pdf` (page 3, option one) and `F:\Downloads\Ullidam_Logo_Bundle` (16 SVG logos).

## 1. Logos
- Replace the PDF-cut vectors in `components/layout/logo-paths.ts` with the official SVGs. The components keep their names, so every placement follows.
- Use: mark alone (1); horizontal (11 on light, 12 on dark) for the header, mobile menu, portal and cards; horizontal with tagline (9, 10) where width allows; stacked with tagline (7, 8) for the footer and link preview; mark on Deep Forest (2) for icons.
- Not used: the Malayalam wordmarks (13 to 16), because the site is English-only (CLAUDE.md 8A).
- Colours as in the files: the mark is Vital Leaf, the wordmark is Deep Slate on light and Soft Alabaster on dark.

## 2. Type (public site only)
- Headings in **Fraunces** (variable, light to regular weight, sentence case as in the design). Body and interface text in **Inter**. Both self-hosted with next/font.
- Headings stop being set in capitals. Small labels may stay as they are.
- The clinician portal keeps its current fonts.

## 3. Landing (homepage opening)
- Replace the scroll-driven film with one still hero, a clone of option one: the photograph of a woman resting on dark grass with white petals and thin leaf-green spiral rings, the header over it (logo, menu pill, white "Book a session"), headline "A calm space for your mind." in Fraunces at bottom left, a white "Book a session" pill, and the line "Confidential online counselling and psychiatric care, in Malayalam and English." beside it.
- Photo: the PDF holds only a flattened mock-up (about 1600 x 900 site pixels, with text baked in). Clean the baked text out and use it as a stand-in. Ask the client for the original file; swapping it in is one file change.
- Phones (390 x 844): a portrait crop centred on the woman, with a soft forest-green shade behind the text so it stays readable.
- No scroll animation. A short entrance (the text settles in) is allowed and is skipped under reduced motion.
- The header stays dark-toned over the hero. The floating contact rail treats the hero as the landing area.

## 4. Therapists on the homepage
- Replace the hanging ID cards (rope, clips, swing) with a calm row of upright cards that turn over: front shows photo, name, title and availability; back shows how they work, specialties, languages, request and profile links.
- They turn over on hover (devices with a mouse), on click or tap, and with Enter or Space; focus moves sensibly; Esc turns a card back.
- Reduced motion: no 3D turn; the back fades in.
- Desktop shows four across; tablets two by two; phones scroll sideways with snap, the next card peeking.
- The filter chips stay; cards for other services dim.

## Rules
Zero-Emoji, Zero-Price, English-only, colours only from theme.ts, AA contrast, 44 px targets, phones checked at 390 x 844, desktop at 1440 x 900.

## Acceptance
1. Every logo on the site comes from the bundle; nothing of the old cut remains.
2. Public pages render Fraunces headings and Inter text; the portal is unchanged.
3. Homepage at 1440 x 900 matches option one side by side.
4. No scroll-pinned film; no horizontal scroll at 360, 390, 768, 1440.
5. Cards turn over by mouse, touch and keyboard; reduced motion works.
6. Type check, lint, tests and build pass.
