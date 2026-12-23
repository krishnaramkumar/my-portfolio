---
name: "KRISHNARAMKUMAR — Editorial Monochrome"
description: "Minimalist editorial and SaaS-inspired portfolio design system with strict monochrome surfaces and exclusive emerald green accents."
---

## Overview

This design system powers the personal portfolio of **KRISHNARAMKUMAR. B**, a B.Com Computer Applications student from Sivakasi, Tamil Nadu, India. It combines minimalist editorial clarity with modern developer-portfolio precision to present academic foundations, internship experience, and project work at an executive standard suitable for corporate recruiters.

The visual language relies on high-contrast monochrome surfaces—defaulting to deep obsidian dark mode (`#070707`) with a complete high-clarity light mode (`#FFFFFF`)—paired exclusively with emerald green (`#22C55E` / `#16A34A`) for active states, status indicators, and primary calls to action.

## Colors

The palette is strictly monochrome with emerald green as the sole accent hue. Blue, purple, cyan, pink, orange, and multi-hue gradients are never used.

- **Surfaces:** Step outward by subtle tonal shifts (`#070707` → `#111111` → `#141414` in dark mode; `#FFFFFF` → `#F8F8F8` → `#F2F2F2` in light mode) separated by crisp hairline borders (`rgba(255,255,255,0.12)` dark / `rgba(0,0,0,0.10)` light).
- **Accent:** Emerald green (`#22C55E` in dark mode, `#16A34A` in light mode and hover states) signals availability, primary actions, and active navigation.

```yaml
colors:
  accent-hover: "#16A34A"
  light:
    surface: "#FFFFFF"
    on-surface: "#0A0A0A"
    surface-container: "#F8F8F8"
    on-surface-container: "#0A0A0A"
    surface-container-high: "#F2F2F2"
    on-surface-container-high: "#0A0A0A"
    on-surface-variant: "#4A4A4A"
    muted: "#6B6B6B"
    outline: "#E6E6E6"
    accent: "#16A34A"
    on-accent: "#002109"
    accent-container: "#EBF3E7"
    on-accent-container: "#003915"
  dark:
    surface: "#070707"
    on-surface: "#FFFFFF"
    surface-container: "#111111"
    on-surface-container: "#FFFFFF"
    surface-container-high: "#141414"
    on-surface-container-high: "#FFFFFF"
    on-surface-variant: "#D4D4D4"
    muted: "#8E8E8E"
    outline: "#252525"
    accent: "#22C55E"
    on-accent: "#070707"
    accent-container: "#002109"
    on-accent-container: "#4AE176"
```

## Typography

A dual-font hierarchy pairs **Space Grotesk** for display headlines, section titles, numeric statistics, and brand identity with **Inter** for navigation, body copy, tags, form inputs, and UI labels.

```yaml
typography:
  display-lg:
    fontFamily: "Space Grotesk"
    fontSize: 52px
    fontWeight: 700
    lineHeight: 58px
    letterSpacing: -1.2px
  display-lg-mobile:
    fontFamily: "Space Grotesk"
    fontSize: 32px
    fontWeight: 700
    lineHeight: 38px
    letterSpacing: -0.6px
  headline-lg:
    fontFamily: "Space Grotesk"
    fontSize: 36px
    fontWeight: 700
    lineHeight: 44px
    letterSpacing: -0.7px
  headline-lg-mobile:
    fontFamily: "Space Grotesk"
    fontSize: 28px
    fontWeight: 700
    lineHeight: 34px
    letterSpacing: -0.4px
  headline-md:
    fontFamily: "Space Grotesk"
    fontSize: 24px
    fontWeight: 600
    lineHeight: 32px
    letterSpacing: -0.3px
  stat-lg:
    fontFamily: "Space Grotesk"
    fontSize: 28px
    fontWeight: 700
    lineHeight: 34px
    letterSpacing: -0.4px
  title-lg:
    fontFamily: "Space Grotesk"
    fontSize: 20px
    fontWeight: 600
    lineHeight: 28px
    letterSpacing: -0.2px
  title-md:
    fontFamily: "Space Grotesk"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 24px
    letterSpacing: 0px
  body-lg:
    fontFamily: "Inter"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 26px
    letterSpacing: 0px
  body-md:
    fontFamily: "Inter"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 22px
    letterSpacing: 0px
  body-sm:
    fontFamily: "Inter"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0px
  label-lg:
    fontFamily: "Inter"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0.1px
  label-md:
    fontFamily: "Inter"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0.4px
  label-sm:
    fontFamily: "Inter"
    fontSize: 12px
    fontWeight: 600
    lineHeight: 14px
    letterSpacing: 0.8px
```

## Layout & Spacing

The portfolio uses a **Fixed-Max-Width Grid** (`1200px` max width) centered with generous horizontal margins (`24px` mobile, `32px` tablet/desktop) and an `8px` base spacing rhythm (`4px` micro-step). Sections are separated by `96px` vertical breathing room on desktop and `64px` on mobile, overlaid on a subtle monochrome architectural grid texture.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section-sm: 64px
  section-lg: 96px
  page-margin: 24px
```

## Elevation & Depth

Hierarchy is established through **low-contrast hairline borders** (`1px solid rgba(255,255,255,0.12)` in dark mode and `1px solid rgba(0,0,0,0.10)` in light mode) and tonal surface stepping rather than heavy drop shadows. The sticky navigation bar uses subtle glassmorphism (`backdrop-blur-md`). Interactive cards highlight their border with emerald green on hover. The hero portrait frame carries a subtle emerald border glow.

## Shapes

Clean, architectural corner radii keep cards and controls sharp yet approachable.

```yaml
rounded:
  sm: 6px
  DEFAULT: 10px
  md: 12px
  lg: 16px
  xl: 20px
  full: 9999px
```

## Motion & Micro-interaction

Motion is understated, crisp, and purposeful. Hover border and color transitions land quickly (`150ms`), scroll-reveal entrances decelerate smoothly (`350ms`), and interactive project cards flip cleanly in 3D (`500ms`). All animations honour `prefers-reduced-motion` and animate only `transform`, `opacity`, and color properties.

```yaml
motion:
  state-change:
    duration: 150ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 350ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  card-flip:
    duration: 500ms
    delay: 0ms
    timingFunction: cubic-bezier(0.4, 0, 0.2, 1)
```

## Voice & Content Strategy

- **Tone:** Executive, factual, and grounded—written for corporate recruiters and hiring managers without buzzwords or exaggeration.
- **Capitalisation:** Section kickers use uppercase tracking (`01 / ABOUT`). Headings use sentence case with terminal punctuation (`A little about me.`).
- **Truthfulness:** Present all academic projects as portfolio showcase entries with editable placeholder links, and never invent CGPA, certifications, internship dates, or testimonials.

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Chip** → `@components/chip.html` — `chip-action`, `chip-input`, `chip-with-icon`
- **Input Field** → `@components/input-field.html` — `input-field-text`, `input-field-icon`
- **Typography** → `@components/typography.html` — `typography-display`, `typography-body`, `typography-label`

## Do's and Don'ts

- **Do** default to Dark Mode (`#070707`) with a fully functional Light Mode (`#FFFFFF`) toggle.
- **Do** use Space Grotesk for all headings, numbers, titles, and brand identity, and Inter for body text, navigation, labels, and buttons.
- **Do** use a clean monochrome placeholder frame for the hero portrait without inventing a fake face or altering identity.
- **Don't** use blue, purple, cyan, pink, orange, or rainbow gradients anywhere.
- **Don't** include a testimonials section, fake reviews, or fabricated social links.
