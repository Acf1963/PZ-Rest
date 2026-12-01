---
name: "PZ Rest — Pérola do Zango"
description: "Warm, editorial Portuguese culinary design system pairing royal cobalt brand accents from the PZ monogram with roasted wood tones and linen surfaces."
---

## Overview

PZ Rest (Pérola do Zango) is an authentic Portuguese restaurant in Zango 2 specializing in *Leitão à Bairrada* slow-roasted in a wood-fired oven (*forno a lenha*). The visual language balances traditional Portuguese hospitality with modern editorial clarity: warm off-white linen surfaces, deep charcoal ink, roasted wood-crust amber accents, and the brand's signature royal cobalt blue drawn directly from the Pérola do Zango monogram.

Designed for both hungry mobile diners reserving a table on the go and desktop visitors browsing the full menu and wine list, the system prioritizes generous breathing room, scannable typography, and tactile, appetite-inducing photography.

## Colors

The palette anchors on the royal cobalt blue (`#12399F`) of the PZ Rest logo, deepened to `#002477` for accessible primary actions, and paired with roasted-wood amber (`#8F4D21`) and warm linen surfaces (`#FDF9F3`). A dedicated WhatsApp green (`#0E7A3E`) is reserved exclusively for WhatsApp reservation and ordering buttons.

- **Primary & Primary Container:** Brand identity, primary navigation actions, and active category states.
- **Secondary:** Warm wood-fired culinary accents, specialty badges, and subtle highlights.
- **Surface Hierarchy:** Warm linen off-white (`#FDF9F3`) stepping through tonal parchment containers (`#F7F3ED`, `#F1EDE7`, `#E6E2DC`) to separate menu sections without heavy borders.
- **WhatsApp:** Used strictly for direct WhatsApp reservation and pre-order CTAs.

```yaml
colors:
  whatsapp: "#0E7A3E"
  on-whatsapp: "#FFFFFF"
  light:
    primary: "#002477"
    on-primary: "#FFFFFF"
    primary-container: "#12399F"
    on-primary-container: "#FFFFFF"
    secondary: "#8F4D21"
    on-secondary: "#FFFFFF"
    secondary-container: "#FFDBC9"
    on-secondary-container: "#532200"
    tertiary: "#561800"
    on-tertiary: "#FFFFFF"
    tertiary-container: "#7B2600"
    on-tertiary-container: "#FFDBCF"
    error: "#BA1A1A"
    on-error: "#FFFFFF"
    error-container: "#FFDAD6"
    on-error-container: "#93000A"
    background: "#FDF9F3"
    on-background: "#1C1C18"
    surface: "#FDF9F3"
    surface-dim: "#DDDAD4"
    surface-bright: "#FDF9F3"
    surface-container-lowest: "#FFFFFF"
    surface-container-low: "#F7F3ED"
    surface-container: "#F1EDE7"
    surface-container-high: "#EBE8E2"
    surface-container-highest: "#E6E2DC"
    on-surface: "#1C1C18"
    surface-variant: "#E1E1F1"
    on-surface-variant: "#444653"
    outline: "#747684"
    outline-variant: "#C4C5D5"
    inverse-surface: "#31302D"
    inverse-on-surface: "#F4F0EA"
    inverse-primary: "#B6C4FF"
  dark:
    primary: "#B6C4FF"
    on-primary: "#00277F"
    primary-container: "#12399F"
    on-primary-container: "#FFFFFF"
    secondary: "#FFB68D"
    on-secondary: "#532200"
    secondary-container: "#72360B"
    on-secondary-container: "#FFDBC9"
    tertiary: "#FFB59B"
    on-tertiary: "#5B1A00"
    tertiary-container: "#7B2600"
    on-tertiary-container: "#FFDBCF"
    error: "#FFB4AB"
    on-error: "#690005"
    error-container: "#93000A"
    on-error-container: "#FFDAD6"
    background: "#141310"
    on-background: "#E6E2DC"
    surface: "#141310"
    surface-dim: "#141310"
    surface-bright: "#3A3935"
    surface-container-lowest: "#0F0E0B"
    surface-container-low: "#1C1C18"
    surface-container: "#20201C"
    surface-container-high: "#2B2A26"
    surface-container-highest: "#363531"
    on-surface: "#E6E2DC"
    surface-variant: "#444653"
    on-surface-variant: "#C4C5D5"
    outline: "#8E909E"
    outline-variant: "#444653"
    inverse-surface: "#E6E2DC"
    inverse-on-surface: "#31302D"
    inverse-primary: "#3857BC"
```

## Typography

An editorial pairing of **Crimson Pro** for display and section headlines with **Lato** for menu items, descriptions, prices, and forms, plus **Source Code Pro** for coordinates and technical metadata. Every display and headline level above `32px` defines a dedicated `-mobile` counterpart.

```yaml
typography:
  display-lg:
    fontFamily: "Crimson Pro"
    fontSize: 56px
    fontWeight: 700
    lineHeight: 62px
    letterSpacing: -0.75px
  display-lg-mobile:
    fontFamily: "Crimson Pro"
    fontSize: 32px
    fontWeight: 700
    lineHeight: 38px
    letterSpacing: -0.25px
  display-md:
    fontFamily: "Crimson Pro"
    fontSize: 44px
    fontWeight: 600
    lineHeight: 50px
    letterSpacing: -0.5px
  display-md-mobile:
    fontFamily: "Crimson Pro"
    fontSize: 28px
    fontWeight: 600
    lineHeight: 34px
    letterSpacing: -0.25px
  headline-lg:
    fontFamily: "Crimson Pro"
    fontSize: 36px
    fontWeight: 600
    lineHeight: 42px
    letterSpacing: -0.25px
  headline-lg-mobile:
    fontFamily: "Crimson Pro"
    fontSize: 26px
    fontWeight: 600
    lineHeight: 32px
    letterSpacing: 0px
  headline-md:
    fontFamily: "Crimson Pro"
    fontSize: 24px
    fontWeight: 600
    lineHeight: 30px
    letterSpacing: 0px
  title-lg:
    fontFamily: "Lato"
    fontSize: 20px
    fontWeight: 700
    lineHeight: 28px
    letterSpacing: 0px
  title-md:
    fontFamily: "Lato"
    fontSize: 16px
    fontWeight: 700
    lineHeight: 24px
    letterSpacing: 0.1px
  body-lg:
    fontFamily: "Lato"
    fontSize: 18px
    fontWeight: 400
    lineHeight: 28px
    letterSpacing: 0px
  body-md:
    fontFamily: "Lato"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0.1px
  body-sm:
    fontFamily: "Lato"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0.15px
  label-lg:
    fontFamily: "Lato"
    fontSize: 14px
    fontWeight: 700
    lineHeight: 20px
    letterSpacing: 0.25px
  label-md:
    fontFamily: "Lato"
    fontSize: 12px
    fontWeight: 700
    lineHeight: 16px
    letterSpacing: 0.4px
  label-sm:
    fontFamily: "Lato"
    fontSize: 11px
    fontWeight: 700
    lineHeight: 14px
    letterSpacing: 0.5px
  mono-sm:
    fontFamily: "Source Code Pro"
    fontSize: 13px
    fontWeight: 500
    lineHeight: 18px
    letterSpacing: 0px
```

## Layout & Spacing

A **Fixed-Max-Width Grid** (`1280px` max container) on desktop with 12 columns and `24px` gutters, collapsing cleanly to a single-column fluid layout on mobile (`375px–430px`) with `16px` page margins. A strict `4px` / `8px` base rhythm governs component padding and section cadence.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section: 64px
  page-margin: 24px
```

## Elevation & Depth

Hierarchy relies primarily on **tonal surface layering** (`surface` → `surface-container-low` → `surface-container-lowest`) and subtle `1px` `outline-variant` hairlines rather than heavy drop shadows. Only sticky navigation bars and floating mobile action bars use a soft, warm-tinted ambient shadow to stay distinct over scrolling content.

## Shapes

Gentle, welcoming curves reflect traditional ceramic platters and printed menus: `8px` default corners on buttons and inputs, `12px`–`16px` on dish cards and photography frames, and `9999px` pills for menu category filters.

```yaml
rounded:
  sm: 4px
  DEFAULT: 8px
  md: 12px
  lg: 16px
  xl: 24px
  full: 9999px
```

## Motion & Micro-interaction

Motion is unhurried and tactile. Button hovers and category tab switches respond in `120ms`, while drawer and section reveals decelerate smoothly over `240ms`. All transitions animate only `transform`, `opacity`, and color, and respect `prefers-reduced-motion`.

```yaml
motion:
  state-change:
    duration: 120ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 240ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  surface-exit:
    duration: 150ms
    delay: 0ms
    timingFunction: cubic-bezier(0.3, 0, 1, 1)
```

## Voice & Content Strategy

- **Tone:** Warm, hospitable, proud of Portuguese culinary craft—never generic or overly formal.
- **Language:** Portuguese (`pt-PT`/`pt-AO`) across all headings, navigation, menu items, prices (`00.000 Kz`), and buttons.
- **Action Labels:** Clear verb-led CTAs (`Reservar pelo WhatsApp`, `Explorar Ementa`, `Enviar Reserva no WhatsApp`).
- **Formatting:** Prices right-aligned or clearly separated in `tabular-nums`, coordinates in monospace (`-9.023454, 13.406355`).

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Input Field** → `@components/input-field.html` — `input-field-text`, `input-field-icon`
- **Tabs** → `@components/tabs.html` — `tabs-horizontal`, `tabs-with-icon`
- **Typography** → `@components/typography.html` — `typography-display`, `typography-body`, `typography-label`
