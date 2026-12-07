---
name: Miranda Law
description: The Estate Planning Desk — restrained editorial design with personal warmth and legal credibility.
colors:
  brand-primary: "#a98d3a"
  brand-primary-hover: "#b89b46"
  brand-accent: "#265d69"
  brand-accent-dark: "#29454b"
  surface-light: "#faf7f0"
  surface-warm: "#e6ddc3"
  surface-dark: "#2c2c2c"
  surface-dark-alt: "#363636"
  surface-dark-muted: "#3f3f3f"
  surface-raised: "#fffdf8"
  text-muted: "#666563"
  text-on-dark-muted: "#d1cec9"
  border-default: "rgb(44 44 44 / 15%)"
  border-brand: "rgb(169 141 58 / 52%)"
  tertiary-warm: "#9c5923"
typography:
  display:
    fontFamily: '"DM Serif Display", Georgia, serif'
    fontSize: "clamp(46px, 5.4vw, 78px)"
    fontWeight: 400
    lineHeight: 1.01
    letterSpacing: "-0.035em"
  display-interior:
    fontFamily: '"DM Serif Display", Georgia, serif'
    fontSize: "clamp(52px, 6.7vw, 92px)"
    fontWeight: 400
    lineHeight: 1.01
    letterSpacing: "-0.035em"
  headline:
    fontFamily: '"DM Serif Display", Georgia, serif'
    fontSize: "clamp(38px, 4.6vw, 64px)"
    fontWeight: 400
    lineHeight: 1.05
    letterSpacing: "-0.035em"
  title:
    fontFamily: '"DM Serif Display", Georgia, serif'
    fontSize: "30px"
    fontWeight: 400
    lineHeight: 1.2
  body:
    fontFamily: '"Manrope", sans-serif'
    fontSize: "18px"
    fontWeight: 400
    lineHeight: 1.7
  reading:
    fontFamily: '"Manrope", sans-serif'
    fontSize: "clamp(17px, 1.25vw, 19px)"
    fontWeight: 400
    lineHeight: 1.78
  label:
    fontFamily: '"Manrope", sans-serif'
    fontSize: "14px"
    lineHeight: 1.45
    letterSpacing: "0.18em"
  navigation:
    fontFamily: '"Manrope", sans-serif'
    fontSize: "15px"
    lineHeight: 1.35
    letterSpacing: "0.065em"
rounded:
  square: "0px"
spacing:
  page-max-width: "1280px"
  page-gutter: "clamp(24px, 4vw, 76px)"
  content-measure: "70ch"
  tap-target: "44px"
  header-height: "84px"
components:
  button-primary:
    backgroundColor: "{colors.brand-primary}"
    textColor: "{colors.surface-dark}"
    rounded: "{rounded.square}"
    padding: "15px 21px"
  button-primary-hover:
    backgroundColor: "{colors.brand-primary-hover}"
    textColor: "{colors.surface-dark}"
  button-intake:
    backgroundColor: "{colors.brand-accent-dark}"
    textColor: "{colors.surface-light}"
    rounded: "{rounded.square}"
    padding: "14px 22px"
  button-intake-hover:
    backgroundColor: "{colors.brand-accent}"
  button-brass:
    backgroundColor: "{colors.brand-primary}"
    textColor: "{colors.surface-dark}"
    rounded: "{rounded.square}"
    padding: "14px 19px"
  button-brass-hover:
    backgroundColor: "{colors.surface-warm}"
  contact-call:
    backgroundColor: "{colors.surface-warm}"
    textColor: "{colors.surface-dark}"
    rounded: "{rounded.square}"
    padding: "11px 16px"
  contact-text:
    backgroundColor: transparent
    textColor: "{colors.surface-light}"
    rounded: "{rounded.square}"
    padding: "11px 16px"
  input:
    backgroundColor: "#ffffff"
    rounded: "{rounded.square}"
    padding: "0.75rem"
    width: "100%"
  editorial-card:
    backgroundColor: "{colors.surface-light}"
    rounded: "{rounded.square}"
    padding: "34px"
---

# Design System: Miranda Law

## Overview

**Creative North Star: "The Estate Planning Desk"**

Restrained and editorial, with legal credibility balanced by personal warmth.
Generous space, clear typography, warm surfaces, and deliberate rules evoke an
orderly desk where a knowledgeable attorney explains an important decision.
Avoid corporate coldness and fear-based imagery.

Components are **precise and restrained**. Serif headings establish authority;
plain interface text and familiar controls keep the experience approachable.
Full-width tonal sections provide structure without turning every item into a
floating panel. Existing desk imagery, firm marks, and attorney portrait carry
the identity; this document does not authorize replacing them.

**Key Characteristics:**

- Editorial serif headings paired with a practical sans serif.
- Floral White and Charcoal foundations, supported by Warm Sand.
- Legacy Gold for emphasis and action; Deep Teal for deliberate contrast.
- Square geometry, thin dividing rules, and readable content measures.
- Tonal depth, selective overlay shadows, and restrained interaction feedback.

Captured from `app/assets/css/main.css`, the Vue components, and approved design
references under `.agents/skills/design-miranda-law-pages/`. The North Star,
palette language, atmosphere, and component character were confirmed by the owner
on 2026-12-07. This is source-derived documentation; browser inspection was
unavailable. `PRODUCT.md` and `BRAND.md` retain authority over product and copy.
Frontmatter records the extracted values; CSS remains the implementation source.

## Colors

A warm editorial palette balances Charcoal authority with Floral White space,
Warm Sand support, and deliberate Legacy Gold and Deep Teal accents.

### Primary

- **Legacy Gold** (`brand-primary`): primary homepage actions, rules, numbers,
  highlights, and focus treatment. Its lighter hover token is
  `brand-primary-hover`.

### Secondary

- **Deep Teal** (`brand-accent`): contrast sections, links, icons, and enabled
  intake-button hover. **Dark Deep Teal** (`brand-accent-dark`) anchors the
  inquiry-submit button and darker teal card states.

### Tertiary

- **Warm Earth** (`tertiary-warm`): supporting article metadata. It is not an
  alternative primary action color.

### Neutral

- **Floral White** (`surface-light`): paper-like surfaces and text on dark areas.
- **Warm Sand** (`surface-warm`): supporting sections and filled contact actions.
- **Charcoal** (`surface-dark`): main text and dark section backgrounds.
  Alternate and muted Charcoal provide adjacent dark surfaces and hover states.
- **Raised Paper** (`surface-raised`): light card feedback and the contact panel.
- **Muted Ink** (`text-muted`) and **Muted Paper** (`text-on-dark-muted`):
  supporting text appropriate to the surrounding tone.
- Default and brand borders preserve the source's translucent `rgb()` values.

**The Neutral Foundation Rule.** Keep paper and Charcoal dominant. Use gold for
action and emphasis, not long passages of body text. Teal is an intentional
contrast surface rather than a replacement for every neutral area.

Compatibility names such as paper, brass, and graphite in CSS refer to the same
semantic colors; they are not extra palette entries. Generated tonal ramps in
the Impeccable sidecar are preview aids, not additional approved application tokens.

## Typography

**Display Font:** DM Serif Display, with Georgia/serif fallback.
**Body Font:** Manrope, with sans-serif fallback.

Regular serif headings and italic accents provide editorial distinction.
Manrope handles body copy, navigation, labels, and actions. Fonts are loaded in
`nuxt.config.ts`; there is no separate monospace or label family.

### Hierarchy

- **Display:** the frontmatter `display` role describes the final homepage hero.
  At 720px and below it uses `clamp(43px, 12vw, 62px)`. Interior display uses its
  separate role; small-screen interior heroes drop to 45px at 480px and below.
- **Headline:** shared section-heading role. Specialized contact, About, and
  article headings have their own existing contextual sizes.
- **Title:** homepage service and benefit headings. Editorial card titles use
  28px; they are not forced into the homepage size.
- **Body:** normal page copy. **Reading** describes article prose, whose
  paragraphs can extend to 72ch; the shared content measure remains 70ch.
- **Label:** uppercase section eyebrows. Homepage variants use 13px, then 12px
  at 720px and below. Navigation is a separate uppercase role.

**The Role Before Scale Rule.** Reuse the observed role and page context. The
site has fluid and contextual sizes, not a declared modular type ratio; do not
invent a universal scale or reduce every heading to one size.

## Layout

Section backgrounds span the viewport while content follows the centered page
grid. The desktop inset is the larger of the fluid gutter and half the space
outside the maximum page width. Major sections share that inset above 800px;
split heroes and process sections use asymmetric inset/gutter padding.

The shared inset becomes 24px at 800px and below. Navigation switches to its
mobile menu at 1120px, independently of content stacking. Header height is 72px
at that threshold and 78px at 800px and below, rather than monotonically shrinking.
Homepage intro/reviews/assistance layouts simplify at 960px; hero/process/FAQ
and article layouts stack at 800px. Benefit/review grids become single-column
at 720px. Small-screen detail adjustments continue at 480px. The contact
component additionally stacks its two columns at 900px.

Editorial card grids use content-driven columns with a 240px minimum; the
four-card variant uses two columns. Split process and FAQ layouts use 39/61 and
40/60 proportions respectively. Follow their source behavior rather than adding
a generic dashboard grid.

There is no declared general spacing scale. Use the existing gutters, content
measure, tap-target minimum, local component padding, and responsive section
rhythms. Check long Spanish/Portuguese labels without changing content order.

## Elevation & Depth

Depth comes primarily from tonal layers and dividing rules. Cards rest within
the section surface; dropdowns and the cookie notice use shadows to distinguish
overlays. The inquiry-submit button adds a short lift and shadow on enabled
hover. Header edging behaves as a dividing line, not a floating card shadow.
Exact shadows live in `.impeccable/design.json` and the source stylesheet.

**The Selective Lift Rule.** Keep ordinary content grounded. Reuse established
overlay and interaction shadows instead of applying a shadow to every container.

## Shapes

Square corners and rectangular sections define the system. Thin borders and
shared grid rules organize cards and fields; the gold eyebrow line is a compact
signature. Do not introduce pill buttons or rounded panels as a new default.
Icons use `@lucide/vue`; preserve decorative-icon hiding and meaningful control
names. Existing image crops and section clipping belong to their page context.

## Components

### Buttons

Precise actions with visible state changes. The homepage primary uses Legacy
Gold with Charcoal text and a lighter hover. Hero/contact instances are larger
than the base homepage variant. Focus combines a paper outline and gold outer
ring; active feedback scales slightly.

The inquiry-submit button is a distinct Dark Deep Teal variant with Floral
White text, a gold bottom border, and an arrow. Enabled hover lifts it slightly;
pending delivery disables it and changes its label. Preserve both variants;
neither is evidence for a universal primary-button style on every page.

The follow-up preview also uses the existing shared brass button: a lighter
weight action with Warm Sand hover, rather than the homepage primary's hover.

Call/text actions form a paired group: filled Warm Sand for call and a transparent
outlined action for text on dark sections. Both become paper-filled on hover.
Compact header instances retain the shared minimum tap target.

### Cards / Containers

Editorial cards form ruled grids with square corners, a number, serif title,
body, and optional text link. Linked cards change their surface tone on hover
and show an inset focus-within outline. Static cards do not inherit interactive
feedback. Homepage service cards form an editorial list rather than floating
tiles. The contact panel uses Raised Paper, a thin border, and a gold top rule.

### Inputs / Fields

Labels sit above full-width white fields with a thin dark translucent border.
The current implementation retains native browser focus; it has no custom
field-error border or validation-icon system. Delivery errors appear as a
separate status message. Do not document an aspirational state as implemented.

### Navigation

A sticky Charcoal header supports paper-colored uppercase links and a gold
contact action. Current links use a gold underline. Desktop dropdowns use a
paper surface, gold top rule, and structural shadow; mobile submenus become
inset lists with a gold left rule and no shadow. Preserve explicit open state,
Escape handling, keyboard operation, mobile focus management, and scroll locking.

### Section Eyebrow

A short gold rule precedes an uppercase, widely tracked label. Tone changes
follow the surrounding section; homepage dark labels use Charcoal while the
shared dark variant uses teal. Reuse `SectionEyebrow.vue` rather than drawing
slightly different rules in each new section.

### FAQ

Ruled rows use serif question buttons, plus/minus indicators, and a compact
answer measure. The shared Vue accordion opens one answer at a time, initially
the first unless configured otherwise. Preserve `aria-expanded`, controlled
answer IDs, and full-row keyboard activation. Homepage and dark FAQ contexts
have different tone assignments.

### Motion and Preview Specimens

State feedback uses short transitions; the hero has a restrained staggered
entrance. The existing trust strip scrolls continuously. Respect reduced motion:
stop that track, hide its duplicate, remove smooth scrolling, and suppress
animation/transition duration. Timing and shadow metadata belong in the sidecar.

The sidecar contains self-contained specimens, not replacement Vue components.
It preserves source CSS variables with fallbacks. There is no established chip
or dialog system to document. Source inconsistencies such as undeclared blog
color variables and the intake panel's fallback color are not new design tokens.

## Do's and Don'ts

### Do:

- **Do** preserve the existing fonts, semantic palette, and approved imagery.
- **Do** use tonal section changes, spacing, and rules to establish hierarchy.
- **Do** retain each page family's type sizes and responsive behavior.
- **Do** preserve visible keyboard feedback and reduced-motion behavior.
- **Do** apply interactive card treatment only when the card contains a link.
- **Do** check translated labels and body copy at desktop, tablet, and phone widths.

### Don't:

- **Don't** replace the established identity with generic corporate or fear-based imagery.
- **Don't** use gold for long body text or turn every section into an accent surface.
- **Don't** introduce pill geometry or blanket card shadows as a new default.
- **Don't** flatten the distinct homepage, intake, and contact-action button variants.
- **Don't** fabricate a spacing scale, type ratio, component family, or field state.
- **Don't** treat generated preview ramps as approved production colors.
