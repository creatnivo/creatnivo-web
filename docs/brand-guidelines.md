# CreatNivo — Website Design Notes

How the site looks and why. Tokens live in [tailwind.config.js](../tailwind.config.js), shared classes in [src/index.css](../src/index.css), and all copy in [src/content.ts](../src/content.ts) (sourced from [website-content.md](website-content.md)).

## Direction

Editorial, not template. The page reads like a well-set printed brochure: big confident type, a strict grid, hairline rules, warm paper and one accent. We avoid the common "startup site" kit — gradient blobs, glass panels, glowing buttons, icon-in-a-tile card grids, sparkle badges and invented stats.

## Logo

Source files live in `public/brand/`. They were cut from the master logo (stacked mark over wordmark, transparent PNG).

- **Header:** horizontal lockup, with the mark (30–34px tall) beside the wordmark (16–18px), in [src/components/Logo.tsx](../src/components/Logo.tsx). It stays legible down to 320px-wide screens.
- **Footer (dark):** the light version. The navy becomes paper and the teal is brightened slightly; the ribbon shading is preserved.
- **Icons:** `favicon.ico`, `favicon-16x16.png`, `favicon-32x32.png`, `apple-touch-icon.png`, `icon-192/512.png` and `icon-maskable-512.png`. Each is the mark on a light tile, so it reads on light and dark browser tabs. `og-image.png` is used for link previews.
- Never recolour, stretch or add effects to the mark. Keep clear space of at least half the mark's height around it.

## Colour

The palette is taken from the logo.

| Token | Hex | Use |
|---|---|---|
| `paper` | `#F2F1ED` | Page background |
| `paper-deep` | `#E5E4DE` | Alternate section band (How We Work), second hero step |
| `paper-light` | `#FAFAF8` | Form card, dialog |
| `ink` | `#121F24` | Logo navy: text, solid buttons, dark bands (Services, footer) |
| `ink-soft` / `ink-muted` | `#34444A` / `#5D6A6F` | Body copy / labels and meta |
| `brand` | `#107879` | Logo teal: marks only, such as bullets, steps and the top edge of "Elevate" |
| `brand-deep` | `#0B6061` | Teal *text* on paper (passes WCAG AA) |
| `brand-light` | `#3CB8B1` | Teal text and marks on `ink` |

Teal is used sparingly: one headline line in the hero and small marks elsewhere, never as a large background fill.

## Type

- **Bricolage Grotesque** (display): headlines, service titles, numbers. Tight tracking (−0.03 to −0.045em) at large sizes.
- **Hanken Grotesk** (text): body, labels, form.
- Section labels: small uppercase with wide tracking, led by a two-digit number (`01 About us`).

## Layout

- 12-column grid. Sections place their label in columns 1–3 and content in 4–12, giving every section the same left margin rhythm.
- Rules (`border-line`) separate rows instead of boxes and shadows.
- Corners are near-square (2px). Buttons are solid ink or ink outline.

## Signature elements

- **Rising steps** in the hero: *Create. Innovate. Elevate.* drawn as three blocks of increasing height.
- **Services by pillar**: the six services sit under Design, Engineering and Growth, numbered 01–06 across the pillars.
- **Process track**: four steps on a ruled line; Evolve loops back to Discover.

## Before publishing

- Add a verified business email and social links in `src/content.ts` (`site.email`, `site.social`). Empty values are hidden. Phone numbers and the address are left off for now.
- Confirm the inbox in `RECIPIENT` and the live domain in `SITE_DOMAIN` at the top of `public/api/contact.php`.
- Confirm service readiness (particularly AI & Business Automation) and have the founders approve the copy and the privacy notice.
- Do not add client logos, testimonials, figures, guarantees or registration claims unless they are verified.
