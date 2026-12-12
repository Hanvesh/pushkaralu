---
name: "Samanvaya Operations Portal — Godavari Pushkaralu 2027"
description: "Calm, high-contrast, Telugu-first government command-and-control design system for the Godavari Pushkaralu 2027 Integrated Command and Control Centre."
---

## Overview

Samanvaya Operations Portal is a serious public-safety command-and-control interface for Godavari Pushkaralu 2027, uniting 12 independently deployed civic and emergency systems into one calm, authoritative operational view. Designed for ICCC commanders, duty officers, police, health, sanitation, GIS, and field personnel, it prioritizes rapid scannability, zero decorative clutter, WCAG AA legibility, and Telugu-first bilingual clarity.

The visual style is **Calm Government Operations**: crisp off-white surfaces, deep navy command chrome, Godavari river blue interactive accents, and strictly semantic status colors paired with explicit text labels and icons so no critical signal relies on color alone.

## Colors

The palette pairs authoritative Deep Navy (`primary`) and Godavari River Blue (`secondary`) with high-contrast off-white surfaces (`surface`, `surface-container-low`, `surface-container`). Semantic hues—Emergency Red (`error`), Safety Amber (`warning`), and Operational Green (`success`)—are reserved exclusively for operational state, severity, and feed health.

```yaml
colors:
  success: "#15803D"
  on-success: "#FFFFFF"
  success-container: "#DCFCE7"
  on-success-container: "#14532D"
  warning: "#B45309"
  on-warning: "#FFFFFF"
  warning-container: "#FEF3C7"
  on-warning-container: "#78350F"
  critical-black: "#111827"
  on-critical-black: "#FFFFFF"
  light:
    primary: "#0F2544"
    on-primary: "#FFFFFF"
    primary-container: "#D6E3FF"
    on-primary-container: "#041B3A"
    secondary: "#166491"
    on-secondary: "#FFFFFF"
    secondary-container: "#CBE6FF"
    on-secondary-container: "#001E30"
    tertiary: "#9B4500"
    on-tertiary: "#FFFFFF"
    tertiary-container: "#FFDBCA"
    on-tertiary-container: "#331200"
    error: "#BA1A1A"
    on-error: "#FFFFFF"
    error-container: "#FFDAD6"
    on-error-container: "#410002"
    background: "#F8F9FB"
    on-background: "#1B1B1E"
    surface: "#F8F9FB"
    surface-dim: "#DBD9DC"
    surface-bright: "#FFFFFF"
    surface-container-lowest: "#FFFFFF"
    surface-container-low: "#F2F4F8"
    surface-container: "#E9ECF2"
    surface-container-high: "#E1E5ED"
    surface-container-highest: "#D8DDE7"
    on-surface: "#1B1B1E"
    surface-variant: "#E1E2EB"
    on-surface-variant: "#44474E"
    outline: "#6B7280"
    outline-variant: "#CBD5E1"
    inverse-surface: "#1E293B"
    inverse-on-surface: "#F8FAFC"
    inverse-primary: "#B3C7EE"
  dark:
    primary: "#B3C7EE"
    on-primary: "#041B3A"
    primary-container: "#1C3150"
    on-primary-container: "#D6E3FF"
    secondary: "#8FCDFF"
    on-secondary: "#001E30"
    secondary-container: "#004B71"
    on-secondary-container: "#CBE6FF"
    tertiary: "#FFB68E"
    on-tertiary: "#331200"
    tertiary-container: "#763300"
    on-tertiary-container: "#FFDBCA"
    error: "#FFB4AB"
    on-error: "#690005"
    error-container: "#93000A"
    on-error-container: "#FFDAD6"
    background: "#121316"
    on-background: "#E3E2E5"
    surface: "#121316"
    surface-dim: "#0D0E10"
    surface-bright: "#292A2C"
    surface-container-lowest: "#0D0E10"
    surface-container-low: "#1B1B1E"
    surface-container: "#1F2229"
    surface-container-high: "#292D36"
    surface-container-highest: "#343944"
    on-surface: "#E3E2E5"
    surface-variant: "#44474E"
    on-surface-variant: "#C4C6CF"
    outline: "#8E9098"
    outline-variant: "#334155"
    inverse-surface: "#E3E2E5"
    inverse-on-surface: "#1B1B1E"
    inverse-primary: "#0F2544"
```

## Typography

A Telugu-first, high-legibility pairing: **Noto Sans Telugu** anchors Telugu and bilingual interface copy with generous line-heights for diacritics (`ottulu` and `gunintalu`), **Instrument Sans** provides crisp geometric clarity for English headings and labels, and **Source Code Pro** renders tabular timestamps (IST), Place IDs, incident numbers, and system telemetry.

```yaml
typography:
  display-lg:
    fontFamily: "Instrument Sans"
    fontSize: 32px
    fontWeight: 700
    lineHeight: 40px
    letterSpacing: -0.5px
  display-lg-mobile:
    fontFamily: "Instrument Sans"
    fontSize: 26px
    fontWeight: 700
    lineHeight: 34px
    letterSpacing: -0.25px
  headline-lg:
    fontFamily: "Noto Sans Telugu"
    fontSize: 24px
    fontWeight: 700
    lineHeight: 34px
    letterSpacing: -0.2px
  headline-md:
    fontFamily: "Noto Sans Telugu"
    fontSize: 20px
    fontWeight: 600
    lineHeight: 28px
    letterSpacing: 0px
  title-lg:
    fontFamily: "Noto Sans Telugu"
    fontSize: 18px
    fontWeight: 600
    lineHeight: 26px
    letterSpacing: 0px
  title-md:
    fontFamily: "Noto Sans Telugu"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 24px
    letterSpacing: 0px
  body-lg:
    fontFamily: "Noto Sans Telugu"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0px
  body-md:
    fontFamily: "Noto Sans Telugu"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 21px
    letterSpacing: 0px
  label-lg:
    fontFamily: "Noto Sans Telugu"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0.1px
  label-md:
    fontFamily: "Noto Sans Telugu"
    fontSize: 12px
    fontWeight: 600
    lineHeight: 16px
    letterSpacing: 0.2px
  label-sm:
    fontFamily: "Noto Sans Telugu"
    fontSize: 11px
    fontWeight: 600
    lineHeight: 14px
    letterSpacing: 0.3px
  mono-md:
    fontFamily: "Source Code Pro"
    fontSize: 13px
    fontWeight: 500
    lineHeight: 18px
    letterSpacing: 0px
  mono-sm:
    fontFamily: "Source Code Pro"
    fontSize: 11px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0px
```

## Layout & Spacing

Desktop-first command-center layout using a persistent 240px left navigation rail, a 64px top command bar, and a 12-column fluid operational grid with `16px` gutters and `24px` page margins. On tablet (`768px`) and mobile (`390px`), the navigation rail collapses into a drawer and multi-column grids stack into single-column touch-friendly cards with minimum `44px` hit targets.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section: 24px
  page-margin: 24px
```

## Elevation & Depth

Samanvaya uses **crisp 1px `outline-variant` borders and tonal surface steps** (`surface` -> `surface-container-lowest` -> `surface-container-low`) rather than heavy drop shadows or frosted glass. Drawers and popovers use a subtle, grounded shadow for spatial separation only. **No `backdrop-blur` or glassmorphism is permitted.**

## Shapes

Restrained, utilitarian corner radii keep operational cards, tables, and controls structured and authoritative.

```yaml
rounded:
  sm: 4px
  DEFAULT: 6px
  md: 8px
  lg: 12px
  full: 9999px
```

## Motion & Micro-interaction

Fast, deterministic state transitions (`100ms` for hover/focus/toggles, `200ms` for drawers and popovers). No decorative animations, no pulsing dots, and strict respect for `prefers-reduced-motion`.

```yaml
motion:
  state-change:
    duration: 100ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 200ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  surface-exit:
    duration: 150ms
    delay: 0ms
    timingFunction: cubic-bezier(0.3, 0, 1, 1)
```

## Voice & Content Strategy

- **Telugu-first, bilingual:** Primary headings, navigation, status badges, and operational labels appear in Telugu with clear English counterparts or an instant language switch (`తెలుగు / English`).
- **Provenance on every metric:** Every data card, alert, and map popover displays `Source: <system> | Updated: <IST time> | Confidence: <level>`.
- **Privacy by default:** Caller phone numbers, personal names, and sensitive incident details are masked (`+91 ••••• ••412`) behind explicit "Request Access" audit controls.
- **Human-in-the-loop actions:** Critical actions (dispatch escalation, public advisory publish, crowd diversion) use explicit verb labels and require confirmation with approval/audit metadata.

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Badge** → `@components/badge.html` — `badge-numeric`, `badge-dot`
- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Chip** → `@components/chip.html` — `chip-action`, `chip-input`, `chip-with-icon`
- **Drawer** → `@components/drawer.html` — `drawer-left`
- **Table** → `@components/table.html` — `table-standard`, `table-interactive`, `table-selectable`

## Do's and Don'ts

- **Do** pair every severity or status color with an icon and text label (e.g., `P1 అత్యవసరం / Critical`).
- **Do** use `tabular-nums` and IST timestamps (`14:32 IST`) on all operational tables and feeds.
- **Don't** use `backdrop-blur`, glassmorphism, decorative gradients, gamification badges, stock photos, or unrequested charts.
- **Don't** expose unmasked PII or trigger automatic public alerting without human approval.
