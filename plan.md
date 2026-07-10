# Abdraman Ibrahim Nassour — Premium Portfolio Website

## Complete Creative & Technical Implementation Plan

---

## 1. Project Overview

### The Vision

This is not a portfolio website. This is a **digital product experience** that introduces Abdraman Ibrahim Nassour — a Software Engineer who builds reliable digital products.

The website should feel like visiting the homepage of a premium SaaS product or an Apple keynote — every pixel intentional, every animation purposeful, every interaction rewarding.

### Positioning Statement

> "A professional Software Engineer who builds reliable digital products."

### Design DNA

| Attribute       | Weight |
|-----------------|--------|
| Professional    | 70%    |
| Creative        | 30%    |

The site communicates: **trust → competence → craftsmanship → creativity** — in that order.

### Core Principles

1. **Show, Don't Tell** — Architecture visualizations over skill bars. Product storytelling over project cards.
2. **Cinematic Pacing** — Each section is a "scene" with intentional rhythm, breathing room, and dramatic reveals.
3. **Engineering as Art** — The code architecture visualization itself becomes the most impressive visual on the site.
4. **Restraint Over Excess** — Every animation must earn its place. No particles, no matrix rain, no gaming aesthetics.

---

## 2. Creative Vision

### Mood Board Direction

**References:**
- **Reza Ghasemzadeh (rezaghz.com):** Personal branding with large hero portrait, clean sections, skill pills, experience cards with company logos, and a warm call-to-action.
- **Apple Product Pages:** Scroll-triggered reveals, large typography, product photography with dramatic lighting, sticky sections.
- **Linear.app:** Ultra-clean dark UI, subtle gradients, precise spacing, monochromatic with one accent.
- **Vercel:** Developer-oriented minimalism, code-as-design, terminal aesthetics, crisp typography.
- **Awwwards Portfolios:** Cinematic page loads, cursor effects, magnetic buttons, horizontal scrolling showcases.

### Emotional Journey

```
Landing → "This looks premium" (Trust)
     ↓
Hero → "This person is serious" (Competence)
     ↓
About → "Interesting journey" (Connection)
     ↓
Tech Ecosystem → "Impressive architecture thinking" (Respect)
     ↓
Projects → "These are real, polished products" (Proof)
     ↓
Experience → "Solid background" (Credibility)
     ↓
Philosophy → "We think alike" (Alignment)
     ↓
Contact → "I want to work with this person" (Action)
```

### What This Site Is NOT

- ❌ A resume/CV converted to HTML
- ❌ A template with swapped content
- ❌ A dashboard or admin panel
- ❌ A list of skills with progress bars
- ❌ A generic developer portfolio with GitHub stats

---

## 3. Design System

### 3.1 Color Palette

#### Primary — Dark Premium Theme

```css
/* Background Layers (darkest → lightest) */
--bg-void:        hsl(225, 15%, 3%);      /* #08090C — deepest background, page base */
--bg-primary:     hsl(225, 15%, 6%);      /* #0E1017 — main content background */
--bg-elevated:    hsl(225, 12%, 10%);     /* #161921 — cards, elevated surfaces */
--bg-surface:     hsl(225, 10%, 14%);     /* #1F222B — hover states, active surfaces */

/* Borders & Dividers */
--border-subtle:  hsl(225, 10%, 16%);     /* barely visible structure lines */
--border-default: hsl(225, 10%, 22%);     /* card borders, section dividers */
--border-strong:  hsl(225, 10%, 30%);     /* emphasized borders, focus rings */

/* Typography */
--text-primary:   hsl(0, 0%, 95%);        /* #F2F2F2 — headings, primary content */
--text-secondary: hsl(225, 8%, 65%);      /* #9DA3AE — body text, descriptions */
--text-tertiary:  hsl(225, 8%, 45%);      /* #696E7A — labels, captions, muted */
--text-ghost:     hsl(225, 8%, 25%);      /* #3B3E46 — decorative, watermarks */
```

#### Accent — Electric Blue

```css
/* Accent Scale */
--accent-50:      hsl(217, 100%, 95%);    /* very light tint — backgrounds */
--accent-100:     hsl(217, 95%, 85%);     /* light — subtle highlights */
--accent-300:     hsl(217, 90%, 70%);     /* medium — secondary actions */
--accent-500:     hsl(217, 92%, 60%);     /* #3B82F6 — PRIMARY ACCENT — CTAs, links */
--accent-600:     hsl(217, 88%, 52%);     /* hover state */
--accent-700:     hsl(217, 85%, 42%);     /* pressed state */
--accent-glow:    hsla(217, 92%, 60%, 0.15); /* glow/shadow color */
--accent-subtle:  hsla(217, 92%, 60%, 0.08); /* very faint accent backgrounds */
```

#### Semantic Colors

```css
--success:   hsl(152, 68%, 52%);   /* #34D399 */
--warning:   hsl(38, 92%, 60%);    /* #F59E0B */
--error:     hsl(0, 84%, 60%);     /* #EF4444 */
```

#### Gradient Tokens

```css
--gradient-hero:       linear-gradient(135deg, var(--bg-void) 0%, hsl(225, 20%, 8%) 50%, var(--bg-void) 100%);
--gradient-accent:     linear-gradient(135deg, hsl(217, 92%, 60%) 0%, hsl(240, 80%, 65%) 100%);
--gradient-card-hover: linear-gradient(135deg, var(--accent-subtle) 0%, transparent 60%);
--gradient-radial-glow: radial-gradient(ellipse at center, var(--accent-glow) 0%, transparent 70%);
--gradient-section:    linear-gradient(180deg, var(--bg-void) 0%, var(--bg-primary) 50%, var(--bg-void) 100%);
```

### 3.2 Typography

#### Font Stack

```css
/* Primary — Headlines & Display */
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap');

/* Monospace — Code & Technical Elements */
@import url('https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600&display=swap');

--font-display: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
--font-mono:    'JetBrains Mono', 'Fira Code', 'SF Mono', monospace;
```

#### Type Scale

| Token             | Size    | Weight | Line-Height | Letter-Spacing | Usage                        |
|-------------------|---------|--------|-------------|----------------|------------------------------|
| `--text-hero`     | 80px    | 800    | 0.95        | -0.03em        | Hero name                    |
| `--text-display`  | 56px    | 700    | 1.05        | -0.025em       | Section titles               |
| `--text-h2`       | 40px    | 700    | 1.15        | -0.02em        | Sub-headings                 |
| `--text-h3`       | 28px    | 600    | 1.25        | -0.015em       | Card titles, features        |
| `--text-h4`       | 22px    | 600    | 1.3         | -0.01em        | Small headings               |
| `--text-body-lg`  | 18px    | 400    | 1.7         | -0.005em       | Lead paragraphs              |
| `--text-body`     | 16px    | 400    | 1.7         | 0              | Body copy                    |
| `--text-sm`       | 14px    | 400    | 1.5         | 0.005em        | Captions, labels             |
| `--text-xs`       | 12px    | 500    | 1.4         | 0.04em         | Overlines, tags              |
| `--text-mono`     | 14px    | 400    | 1.6         | 0              | Code, technical labels       |

#### Mobile Type Scale Overrides

| Token             | Mobile Size |
|-------------------|-------------|
| `--text-hero`     | 40px        |
| `--text-display`  | 32px        |
| `--text-h2`       | 28px        |
| `--text-h3`       | 22px        |

### 3.3 Spacing System

```
4px  → micro spacing (icon gaps)
8px  → tight (padding inside pills/tags)
12px → compact (small card padding)
16px → base (default gap)
24px → comfortable (card content padding)
32px → section inner spacing
48px → between content blocks
64px → between major sections
96px → section vertical padding (desktop)
128px → hero section padding
```

### 3.4 Border Radius

```css
--radius-sm:   6px;    /* pills, tags, small buttons */
--radius-md:   12px;   /* cards, inputs */
--radius-lg:   16px;   /* large cards, modals */
--radius-xl:   24px;   /* feature cards, hero elements */
--radius-full: 9999px; /* circular avatars, round buttons */
```

### 3.5 Shadows & Elevation

```css
/* Layered shadow system for depth */
--shadow-sm:    0 1px 2px hsla(225, 15%, 3%, 0.5);
--shadow-md:    0 4px 12px hsla(225, 15%, 3%, 0.4), 0 1px 3px hsla(225, 15%, 3%, 0.3);
--shadow-lg:    0 8px 30px hsla(225, 15%, 3%, 0.5), 0 2px 8px hsla(225, 15%, 3%, 0.3);
--shadow-xl:    0 16px 50px hsla(225, 15%, 3%, 0.6), 0 4px 16px hsla(225, 15%, 3%, 0.4);
--shadow-glow:  0 0 40px var(--accent-glow), 0 0 80px hsla(217, 92%, 60%, 0.08);
--shadow-inner: inset 0 1px 2px hsla(225, 15%, 3%, 0.3);
```

### 3.6 Glassmorphism

```css
/* Navigation bar glass */
.glass-nav {
  background: hsla(225, 15%, 6%, 0.7);
  backdrop-filter: blur(20px) saturate(180%);
  -webkit-backdrop-filter: blur(20px) saturate(180%);
  border-bottom: 1px solid var(--border-subtle);
}

/* Card glass variant */
.glass-card {
  background: hsla(225, 12%, 10%, 0.5);
  backdrop-filter: blur(16px) saturate(150%);
  border: 1px solid var(--border-subtle);
}
```

### 3.7 Component Tokens

#### Buttons

```
Primary CTA:
  bg: var(--accent-500)
  text: white
  hover: var(--accent-600) + translate(-2px) + shadow-glow
  active: var(--accent-700) + translate(0)
  border-radius: var(--radius-full)
  padding: 14px 32px
  font: 15px / 600

Secondary CTA:
  bg: transparent
  text: var(--text-primary)
  border: 1px solid var(--border-default)
  hover: border-color var(--accent-500) + text var(--accent-300)
  border-radius: var(--radius-full)
  padding: 14px 32px

Ghost:
  bg: transparent
  text: var(--accent-500)
  hover: bg var(--accent-subtle)
  padding: 8px 16px
```

#### Tech Pills / Tags

```
bg: var(--bg-elevated)
text: var(--text-secondary)
border: 1px solid var(--border-subtle)
border-radius: var(--radius-full)
padding: 6px 16px
font: var(--text-xs), uppercase, weight 600
hover: border-color var(--accent-500), text var(--accent-300), bg var(--accent-subtle)
transition: all 300ms cubic-bezier(0.4, 0, 0.2, 1)
```

#### Cards

```
bg: var(--bg-elevated)
border: 1px solid var(--border-subtle)
border-radius: var(--radius-lg)
padding: 32px
hover: border-color var(--border-default), translateY(-4px), shadow-lg
transition: all 500ms cubic-bezier(0.4, 0, 0.2, 1)
```

---

## 4. Layout Structure

### Global Layout

```
┌─────────────────────────────────────────────────────┐
│  NAVIGATION (fixed, glass, z-50)                    │
│  Logo(left) ——————————————————— NavLinks + CTA(right)│
├─────────────────────────────────────────────────────┤
│                                                     │
│  § HERO (100vh, split layout)                       │
│                                                     │
├─────────────────────────────────────────────────────┤
│                                                     │
│  § ABOUT (storytelling timeline)                    │
│                                                     │
├─────────────────────────────────────────────────────┤
│                                                     │
│  § TECHNOLOGY ECOSYSTEM (architecture viz)          │
│                                                     │
├─────────────────────────────────────────────────────┤
│                                                     │
│  § PROJECTS (product showcase)                      │
│                                                     │
├─────────────────────────────────────────────────────┤
│                                                     │
│  § EXPERIENCE & EDUCATION (timeline)                │
│                                                     │
├─────────────────────────────────────────────────────┤
│                                                     │
│  § ENGINEERING PHILOSOPHY (motion typography)       │
│                                                     │
├─────────────────────────────────────────────────────┤
│                                                     │
│  § CONTACT (cinematic ending)                       │
│                                                     │
├─────────────────────────────────────────────────────┤
│  FOOTER (minimal)                                   │
└─────────────────────────────────────────────────────┘
```

### Container System

```css
--container-max: 1280px;  /* standard content width */
--container-lg:  1440px;  /* wide sections (projects) */
--container-sm:  768px;   /* text-heavy sections */
--gutter:        24px;    /* side padding */
```

### Navigation

**Desktop:**
- Fixed to top, transparent on hero, becomes `glass-nav` on scroll.
- Left: Logo — "AIN" monogram in `--font-mono`, weight 700, `--accent-500` color.
- Right: Nav links (Home, About, Stack, Work, Experience, Contact) in `--text-sm` weight 500.
- Far right: "Let's Talk" CTA button (Primary style, small variant).
- Height: 72px. Padding: 0 48px.
- Transition: background and backdrop-filter on scroll (triggered at scrollY > 100px).
- Active link indicated by `--accent-500` color + subtle dot below.

**Mobile:**
- Height: 64px.
- Left: Logo. Right: Hamburger icon (3 lines, animates to X).
- Menu: Full-screen overlay, `--bg-void` at 0.95 opacity, links stacked center.
- Links animate in staggered (100ms delay each) from bottom with fade.

---

## 5. Section Designs

### 5.1 Hero Section

**Layout: Split — 55% Left / 45% Right (Desktop)**

```
┌────────────────────────────────────────────────────────────────┐
│                          100vh                                  │
│                                                                │
│   ┌──── 55% ────────────────┐  ┌──── 45% ──────────────────┐  │
│   │                         │  │                            │  │
│   │  [overline]             │  │   ┌──────────────────┐    │  │
│   │  HELLO, I'M             │  │   │                  │    │  │
│   │                         │  │   │   HERO IMAGE     │    │  │
│   │  [hero-text]            │  │   │   (portrait +    │    │  │
│   │  ABDRAMAN               │  │   │    workspace     │    │  │
│   │  IBRAHIM                │  │   │    composite)    │    │  │
│   │  NASSOUR                │  │   │                  │    │  │
│   │                         │  │   └──────────────────┘    │  │
│   │  [subtitle]             │  │                            │  │
│   │  Software Engineer      │  │   Floating tech icons:     │  │
│   │                         │  │   ⚛ React Native           │  │
│   │  [description]          │  │   ⬡ Node.js               │  │
│   │  Building reliable      │  │   🗄 MongoDB               │  │
│   │  digital products       │  │   🐬 MySQL                 │  │
│   │  with modern            │  │                            │  │
│   │  technologies.          │  │                            │  │
│   │                         │  │                            │  │
│   │  [CTAs]                 │  │                            │  │
│   │  ● View My Work         │  │                            │  │
│   │  ○ Download Resume      │  │                            │  │
│   │                         │  │                            │  │
│   │  [social-row]           │  │                            │  │
│   │  GH · LI · TW           │  │                            │  │
│   │                         │  │                            │  │
│   └─────────────────────────┘  └────────────────────────────┘  │
│                                                                │
│                    ↓ Scroll indicator (pulsing)                 │
└────────────────────────────────────────────────────────────────┘
```

**Content:**

```
Overline:     "HELLO, I'M" — var(--text-xs), uppercase, letter-spacing 0.15em, var(--accent-500)
Name:         "ABDRAMAN\nIBRAHIM\nNASSOUR" — var(--text-hero), weight 800, var(--text-primary)
              Each line on its own row for dramatic scale.
              Name line 1 has accent underline decoration (animated on load).
Subtitle:     "Software Engineer" — var(--text-h3), weight 300, var(--text-secondary)
Description:  "Building reliable digital products with modern technologies."
              — var(--text-body-lg), var(--text-tertiary), max-width 480px
CTA Primary:  "View My Work" → scrolls to Projects
CTA Secondary:"Download Resume" → opens resume PDF
Social:       GitHub, LinkedIn, Twitter — icon row, var(--text-tertiary), hover → var(--accent-500)
```

**Right Side — Hero Visual:**

Generate a hero image with these requirements:
- Professional portrait/silhouette of a software engineer at a modern workstation.
- Dark, moody lighting — cinematic. Think Apple product photography aesthetic.
- Subtle code/UI elements layered in the background (semi-transparent).
- Color palette matches the site: deep blacks, charcoals, with electric blue accents on screens.
- No cartoons, no illustrations — photorealistic or high-end 3D render.

Floating tech icons orbit gently around the portrait:
- React Native atom symbol (electric blue glow)
- Node.js hexagon
- MongoDB leaf
- MySQL dolphin silhouette
- These float with subtle sinusoidal motion (2-4s period, 8-12px amplitude).

**Background Elements:**
- Subtle grid pattern (var(--border-subtle), 1px lines, ~60px cells) with radial mask fading edges.
- Single large radial gradient glow (var(--accent-glow)) centered behind the hero image.
- Optional: very subtle, slow-moving noise/grain texture overlay at 3% opacity.

**Scroll Indicator:**
- Centered at bottom, 32px above fold.
- Small mouse icon or chevron-down with "Scroll" label.
- Gentle bounce animation (translateY 0 → 8px, 2s infinite).

**Mobile Layout:**
- Stacked: Image on top (50vh), text below.
- Name scales to `--text-hero` mobile (40px).
- Single CTA button, full width.
- No floating tech icons on mobile.

---

### 5.2 About Section

**Concept: Interactive Storytelling Timeline — NOT a boring paragraph.**

**Section Header:**
```
Overline:   "ABOUT" — accent, monospace, uppercase
Headline:   "The Journey Behind the Code" — var(--text-display)
Subtitle:   Short 2-line lead paragraph — var(--text-body-lg), var(--text-secondary)
```

**Layout: Horizontal Scrolling Cards (Desktop)**

A horizontally-scrolling timeline triggered by vertical scroll (scroll-jacking alternative: CSS scroll-snap in a horizontal container, or GSAP ScrollTrigger horizontal pin).

```
┌────────────────────────────────────────────────────────────────────────────────┐
│  "The Journey Behind the Code"                                                 │
│                                                                                │
│  ─────●──────────●──────────●──────────●──────────●──── (timeline line)        │
│       │          │          │          │          │                             │
│  ┌─────────┐ ┌─────────┐ ┌─────────┐ ┌─────────┐ ┌─────────┐                 │
│  │  CARD 1 │ │  CARD 2 │ │  CARD 3 │ │  CARD 4 │ │  CARD 5 │                 │
│  │         │ │         │ │         │ │         │ │         │                 │
│  │ The     │ │ Bachelors│ │ First   │ │ Masters │ │ Today   │                 │
│  │ Spark   │ │ Degree  │ │ Lines   │ │ Degree  │ │         │                 │
│  │         │ │         │ │ of Code │ │         │ │         │                 │
│  └─────────┘ └─────────┘ └─────────┘ └─────────┘ └─────────┘                 │
│                                                                                │
│                                        ← drag or scroll →                      │
└────────────────────────────────────────────────────────────────────────────────┘
```

**Timeline Cards (5 cards):**

| # | Title | Content | Icon |
|---|-------|---------|------|
| 1 | "The Spark" | "Every engineer's story starts with curiosity. Mine started with wanting to understand how digital products were built — and then building them myself." | ⚡ Lightning |
| 2 | "Bachelor's Degree" | "Built a strong foundation in computer science fundamentals, algorithms, and systems thinking. This is where theory met practice." | 🎓 Graduation |
| 3 | "First Lines of Code" | "From small scripts to full applications — the journey from student to engineer. Shipping real products to real users." | 💻 Terminal |
| 4 | "Master's Degree" | "Deepened expertise in software architecture, advanced systems, and research. A commitment to engineering excellence." | 📐 Architecture |
| 5 | "Today" | "Building modern mobile and backend systems. React Native apps, Node.js APIs, robust databases — crafting reliable digital products." | 🚀 Rocket |

**Card Design:**
```
Width: 360px (desktop), 300px (mobile)
Height: auto (min 400px)
Background: var(--bg-elevated)
Border: 1px solid var(--border-subtle)
Border-radius: var(--radius-xl)
Padding: 32px

Top: Icon (48px, accent-colored, in a 64px circle with var(--accent-subtle) bg)
Middle: Title (var(--text-h3)), Year label (var(--text-xs), monospace, accent)
Bottom: Description (var(--text-body), var(--text-secondary))

Hover: border-color → var(--accent-500), translateY(-8px), shadow-lg
Active card on scroll: accent top border (3px solid var(--accent-500))
```

**Timeline Line:**
- Horizontal line connecting cards, 2px, var(--border-default).
- Circle nodes at each card position, 12px, filled with var(--accent-500) when active.
- Line fills with accent color as user scrolls through (progress-based).

**Mobile Layout:**
- Vertical timeline (classic left-aligned with line).
- Cards stack vertically.
- Each card fades in on scroll intersection.

---

### 5.3 Technology Ecosystem Section

**Concept: Interactive Software Architecture Visualization — NOT skill bars or simple cards.**

This is the signature section — it visualizes how Abdraman's technology stack works as an interconnected system.

**Section Header:**
```
Overline:   "TECHNOLOGY" — accent, monospace
Headline:   "My Technology Ecosystem" — var(--text-display)
Subtitle:   "The tools and systems I use to build reliable digital products, visualized as the architecture they form."
```

**Layout: Three-Layer Architecture Diagram**

```
┌──────────────────────────────────────────────────────────────────────────┐
│                                                                          │
│                        ┌─────────────────────┐                          │
│                        │   MOBILE LAYER       │                          │
│                        │                     │                          │
│                        │   ┌─────────────┐   │                          │
│                        │   │ React Native│   │                          │
│                        │   │   ⚛️         │   │                          │
│                        │   └──────┬──────┘   │                          │
│                        │          │          │                          │
│                        │  ┌───────┴───────┐  │                          │
│                        │  │ Cross-Platform│  │                          │
│                        │  │ iOS + Android │  │                          │
│                        │  └───────────────┘  │                          │
│                        └──────────┬──────────┘                          │
│                                   │                                      │
│                        ─────── API ───────                               │
│                                   │                                      │
│                        ┌──────────┴──────────┐                          │
│                        │   BACKEND LAYER      │                          │
│                        │                     │                          │
│                        │   ┌─────────────┐   │                          │
│                        │   │  Node.js    │   │                          │
│                        │   │  APIs   ⬡   │   │                          │
│                        │   └──────┬──────┘   │                          │
│                        │          │          │                          │
│                        │  ┌───────┴───────┐  │                          │
│                        │  │   REST/       │  │                          │
│                        │  │   GraphQL     │  │                          │
│                        │  └───────────────┘  │                          │
│                        └──────────┬──────────┘                          │
│                                   │                                      │
│                        ─── Data Layer ───                                │
│                                   │                                      │
│                      ┌────────────┴────────────┐                        │
│                      │    DATABASE LAYER        │                        │
│                      │                          │                        │
│                      │  ┌──────┐    ┌──────┐   │                        │
│                      │  │Mongo │    │MySQL │   │                        │
│                      │  │  DB  │    │      │   │                        │
│                      │  │  🍃  │    │  🐬  │   │                        │
│                      │  └──────┘    └──────┘   │                        │
│                      └──────────────────────────┘                        │
│                                                                          │
└──────────────────────────────────────────────────────────────────────────┘
```

**Implementation:**

Build this as an SVG + CSS/Framer Motion composition (NOT Three.js — keep it performant):

1. **Three horizontal "layers"** stacked vertically, each a rounded rectangle with glass effect.
2. **Technology nodes** are circles/rounded-rects with icon + label inside.
3. **Connection lines** between layers — animated dashed lines or glowing paths that pulse.
4. **Data flow particles** — tiny dots (2-3px, accent-colored) that travel along connection lines, simulating data flow.

**Interaction Design:**

- **On scroll into view:** Layers animate in staggered from bottom → top (500ms delay each).
- **Connection lines draw in:** SVG stroke-dashoffset animation after nodes appear.
- **Hover on a node:** Node scales to 1.08, glows (box-shadow accent-glow), shows tooltip with details:
  ```
  React Native
  "Cross-platform mobile development
   for iOS and Android"
  ─── 3+ years experience
  ```
- **Click on a node:** Expands to show related projects that use this technology.
- **Data flow particles:** CSS or Framer Motion keyframe animation — tiny circles moving along paths.

**Layer Labels (left side, vertical text):**
```
PRESENTATION  →  React Native
BUSINESS      →  Node.js
PERSISTENCE   →  MongoDB / MySQL
```

**Side Panel (right, 35% width on hover/click):**
When user interacts deeply, a side panel slides in showing details of the selected technology:
- Logo
- Description
- Years of experience
- Key projects using it
- Proficiency visual (subtle, tasteful — maybe a small bar, not a percentage)

**Mobile Layout:**
- Simplified vertical stack.
- Each layer is a card.
- No connection animation (just static lines).
- Tap to expand details.

---

### 5.4 Projects Showcase

**Concept: Apple-style product pages — each project gets cinematic treatment.**

**Section Header:**
```
Overline:   "WORK" — accent, monospace
Headline:   "Selected Projects" — var(--text-display)
Subtitle:   "Products I've designed, built, and shipped."
```

**Layout: Full-Width Stacked Product Sections**

Each project is a full-viewport (or near-full) section with its own scroll-triggered animations. Think Apple iPhone page — large device mockup, storytelling text, technology tags.

```
┌─────────────────────────────────────────────────────────────────────┐
│                         PROJECT 1                                    │
│                                                                     │
│   ┌──── 45% ────────────────┐  ┌──── 55% ───────────────────────┐  │
│   │                         │  │                                 │  │
│   │  [overline]             │  │   ┌─────────────────────────┐  │  │
│   │  MOBILE APP             │  │   │                         │  │  │
│   │                         │  │   │     DEVICE MOCKUP       │  │  │
│   │  [title]                │  │   │     (Phone frame        │  │  │
│   │  Project Name           │  │   │      with app           │  │  │
│   │                         │  │   │      screenshot)        │  │  │
│   │  [description]          │  │   │                         │  │  │
│   │  2-3 sentences about    │  │   │                         │  │  │
│   │  the product, its       │  │   └─────────────────────────┘  │  │
│   │  purpose, and impact.   │  │                                 │  │
│   │                         │  │                                 │  │
│   │  [tech-pills]           │  │                                 │  │
│   │  React Native · Node.js │  │                                 │  │
│   │  MongoDB                │  │                                 │  │
│   │                         │  │                                 │  │
│   │  [CTA]                  │  │                                 │  │
│   │  → View Case Study      │  │                                 │  │
│   │                         │  │                                 │  │
│   └─────────────────────────┘  └─────────────────────────────────┘  │
│                                                                     │
└─────────────────────────────────────────────────────────────────────┘
```

**Each project alternates layout direction:**
- Project 1: Text left, mockup right
- Project 2: Mockup left, text right
- Project 3: Full-width hero image, text overlaid

**Project Card Content Structure:**

```
overline:     Category ("MOBILE APP" / "WEB PLATFORM" / "BACKEND SYSTEM")
              — var(--text-xs), uppercase, monospace, accent
title:        Project name — var(--text-h2), weight 700
description:  2-3 sentences — var(--text-body-lg), var(--text-secondary)
tech_pills:   Array of technology tags (React Native, Node.js, MongoDB, etc.)
cta:          "View Case Study →" or "View Project →" — accent link with arrow
image:        Device mockup (phone / laptop / both) with app screenshot
```

**Placeholder Projects (to be replaced with real ones):**

| # | Name | Category | Description | Tech |
|---|------|----------|-------------|------|
| 1 | "HealthTrack Pro" | Mobile App | A health monitoring mobile application with real-time data sync and intuitive dashboards. | React Native, Node.js, MongoDB |
| 2 | "CloudPay" | Fintech Platform | Secure payment processing platform with multi-currency support and transaction analytics. | React Native, Node.js, MySQL |
| 3 | "TaskFlow" | Productivity | Team collaboration tool with real-time updates, task management, and notification systems. | React Native, Node.js, MongoDB |

**Device Mockups:**
- Use CSS-only device frames (phone bezel with rounded corners, notch/island, subtle shadow).
- Inside: Generate screenshots using the `generate_image` tool showing professional app UIs.
- Mockup has subtle perspective transform (`rotateY(-5deg) rotateX(2deg)`) for depth.
- On hover: mockup straightens to 0deg rotation, scales slightly.

**Scroll Animations:**
1. Each project section triggers when 30% visible.
2. Text side: slides in from left (or right for alternating), fade in, 600ms.
3. Mockup: slides up 60px, fade in, 800ms with 200ms delay.
4. Tech pills: stagger in 100ms each.
5. Between projects: large spacing (128px+) to create breathing room.

**Mobile Layout:**
- Single column.
- Mockup on top, text below.
- Smaller device mockup.
- All animations simplified to fade + translateY.

---

### 5.5 Experience & Education Timeline

**Concept: Premium vertical timeline with animated progression.**

**Section Header:**
```
Overline:   "JOURNEY" — accent, monospace
Headline:   "Experience & Education" — var(--text-display)
```

**Layout: Center-Aligned Vertical Timeline**

```
                    ┌────────────────────┐
                    │   Company A        │
                    │   Role · 2023-Now  │ ←── RIGHT
                    │   Description...   │
                    └────────┬───────────┘
                             │
                             ● (accent dot)
                             │
        ┌────────────────────┘
        │
┌───────┴────────────┐
│   Company B        │
│   Role · 2021-2023 │ ←── LEFT
│   Description...   │
└────────────────────┘
        │
        └────────────────────┐
                             │
                             ● (accent dot)
                             │
                    ┌────────┴───────────┐
                    │   University       │
                    │   Master's · Year  │ ←── RIGHT
                    │   Description...   │
                    └────────────────────┘
```

**Timeline Implementation:**

- Center vertical line: 2px wide, var(--border-default). Fills with var(--accent-500) as user scrolls (scroll-progress).
- Nodes: 16px circles, var(--bg-elevated) border var(--accent-500). Fill with accent when scrolled past.
- Cards alternate left/right (desktop). All left-aligned on mobile.

**Card Design:**

```
Background: var(--bg-elevated)
Border: 1px solid var(--border-subtle)
Border-radius: var(--radius-lg)
Padding: 28px
Width: 45% of container (desktop)
Max-width: 520px

Top row: Logo (if company, 40px circle) + Date range (monospace, accent)
Title: Role title — var(--text-h4), weight 600
Org: Company/University name — var(--text-body), accent
Description: 2-3 bullet points — var(--text-body), var(--text-secondary)
Tags: Technologies used (small pills at bottom)

Hover: translateY(-4px), border-color var(--border-default), shadow-md
```

**Timeline Entries:**

| Type | Title | Organization | Period | Description |
|------|-------|-------------|--------|-------------|
| Work | Software Engineer | (Placeholder Company) | 2023 – Present | Building mobile applications and backend systems with React Native and Node.js. |
| Work | Backend Developer | (Placeholder Company) | 2021 – 2023 | Designed and implemented RESTful APIs, database architectures, and server infrastructure. |
| Education | Master's Degree | (Placeholder University) | 2021 – 2023 | Advanced studies in Software Engineering and systems architecture. |
| Education | Bachelor's Degree | (Placeholder University) | 2017 – 2021 | Foundation in Computer Science, algorithms, and software development principles. |

> [!IMPORTANT]
> These entries are placeholders. Abdraman should replace with real experience details.

**Scroll Animations:**
1. Timeline line fills progressively as user scrolls.
2. Each card slides in from its side (left cards from left, right from right).
3. Node dots fill with accent color when card becomes visible.
4. Staggered: card → node fill → connector line fill (100ms intervals).

**Mobile:**
- Single column, left-aligned.
- Timeline line on the left edge.
- All cards on the right.
- Simplified animations (fade + translateY only).

---

### 5.6 Engineering Philosophy Section

**Concept: Large-scale motion typography with cinematic impact.**

**Section Design: Dark, dramatic, full-width. Each philosophy is a "scene."**

**Layout:**

```
┌────────────────────────────────────────────────────────────────┐
│                                                                │
│  (sticky section — text changes as user scrolls)               │
│                                                                │
│                                                                │
│              "Clean Architecture"                               │
│              ═══════════════════                                │
│                                                                │
│        "Every system I build follows clean                     │
│         separation of concerns and SOLID                       │
│         principles. Architecture is the                        │
│         foundation of reliability."                            │
│                                                                │
│                     01 / 04                                     │
│                                                                │
└────────────────────────────────────────────────────────────────┘
```

**Four Philosophy Pillars:**

| # | Title | Description | Visual Accent |
|---|-------|-------------|---------------|
| 01 | "Clean Architecture" | "Every system I build follows clean separation of concerns. Architecture is the foundation of reliability." | Geometric lines forming a layered structure |
| 02 | "Scalable Systems" | "From hundreds to millions of users. I design systems that grow gracefully without compromising performance." | Expanding concentric circles |
| 03 | "User-Centered Design" | "Technology serves people. Every technical decision starts with the question: how does this improve the user's experience?" | Simplified user flow diagram |
| 04 | "Continuous Learning" | "The best engineers never stop learning. I invest in understanding new technologies, patterns, and methodologies." | Ascending steps/gradient |

**Implementation:**

- **Sticky container** pinned for `(4 * 100vh)` scroll distance.
- As user scrolls, current philosophy cross-fades to next.
- Title uses var(--text-display) with dramatic weight.
- Number counter "01 / 04" in monospace, accent, bottom center.
- Each transition: title scales from 0.9 → 1.0, opacity 0 → 1, with 300ms duration.
- Background: very subtle accent gradient shifts position with each philosophy.
- Optional: abstract SVG visual that morphs between states.

**Mobile:**
- Non-sticky. Each philosophy is its own scroll block.
- Simpler transitions (fade only).
- Reduced text size but still dramatic.

---

### 5.7 Contact Section

**Concept: Cinematic closing — like end credits of a premium film.**

**Layout:**

```
┌────────────────────────────────────────────────────────────────┐
│                                                                │
│  Background: subtle gradient glow (centered accent radial)     │
│                                                                │
│                                                                │
│            [overline - monospace, accent]                       │
│            LET'S CONNECT                                       │
│                                                                │
│            [headline - display]                                │
│            Ready to Build                                      │
│            Something Great?                                    │
│                                                                │
│            [subtitle - secondary]                              │
│            I'm always open to discussing new projects,         │
│            creative ideas, or opportunities to be part         │
│            of your vision.                                     │
│                                                                │
│            [email - large, accent, hover underline]            │
│            hello@abdraman.dev                                  │
│                                                                │
│            [buttons row]                                       │
│            ● Send Email    ○ Download Resume                   │
│                                                                │
│            [social icons row]                                  │
│            GH    LI    TW                                      │
│                                                                │
│                                                                │
├────────────────────────────────────────────────────────────────┤
│  FOOTER                                                        │
│  "Designed & Built by Abdraman Ibrahim Nassour"                │
│  "© 2026. All rights reserved."                                │
│                                                                │
│  [scroll-to-top button - right]                                │
└────────────────────────────────────────────────────────────────┘
```

**Design Details:**

- Section background: var(--bg-void) with centered radial accent glow (large, subtle).
- Text centered, max-width 640px.
- Email displayed large (var(--text-h3)) and is the focal point.
- Primary CTA: "Send Email" (mailto: link styled as button).
- Secondary CTA: "Download Resume".
- Social row: GitHub, LinkedIn, Twitter icons, spaced 32px apart.
- Gentle entrance animation: all elements stagger in from bottom (200ms delay each).

**Footer:**
- Minimal. Single line. var(--text-sm), var(--text-tertiary).
- "Back to top" button on the right (circle, arrow-up icon, scrolls to top on click).

---

## 6. Animation System

### 6.1 Core Animation Principles

```
1. PURPOSE    — Every animation communicates meaning (entrance, emphasis, feedback)
2. SUBTLETY   — Prefer 200-600ms durations. Nothing over 1000ms.
3. EASING     — Use custom cubic-bezier curves, not linear.
4. PERFORMANCE — Transform and opacity only. Never animate layout properties.
5. RESPECT     — Respect prefers-reduced-motion. Provide static fallbacks.
```

### 6.2 Easing Curves

```css
--ease-out:      cubic-bezier(0.16, 1, 0.3, 1);       /* primary — exits, reveals */
--ease-in-out:   cubic-bezier(0.65, 0, 0.35, 1);      /* transitions, morphs */
--ease-spring:   cubic-bezier(0.34, 1.56, 0.64, 1);   /* bouncy — buttons, micro */
--ease-smooth:   cubic-bezier(0.4, 0, 0.2, 1);        /* general purpose */
```

### 6.3 Page Load Sequence

```
0ms:      Page background renders (--bg-void)
0-300ms:  Logo fades in (center → navigates to top-left)
300ms:    Navigation links stagger in (50ms each, translateY(-10px) → 0)
500ms:    Hero overline slides in from left (translateX(-30px) → 0)
600ms:    Hero name lines reveal (clip-path inset(0 100% 0 0) → inset(0))
          Each line 150ms stagger
900ms:    Hero subtitle fades in (opacity, translateY(15px) → 0)
1100ms:   Hero description fades in
1300ms:   CTA buttons slide in (translateY(20px) → 0, stagger 100ms)
1500ms:   Social icons fade in (opacity, stagger 80ms)
1600ms:   Hero image slides in from right (translateX(60px) → 0, opacity)
1800ms:   Floating tech icons appear (scale 0 → 1, stagger 150ms)
2000ms:   Background grid fades in (opacity 0 → 1)
2200ms:   Scroll indicator appears (fade + bounce begins)
```

### 6.4 Scroll-Triggered Animations

**Using Framer Motion `useInView` or Intersection Observer:**

| Element           | Trigger     | Animation                                  | Duration | Delay  |
|-------------------|-------------|-----------------------------------------------|----------|--------|
| Section overlines | 20% visible | translateY(20px→0), opacity                   | 400ms    | 0      |
| Section headlines | 20% visible | translateY(30px→0), opacity                   | 500ms    | 100ms  |
| Paragraphs        | 20% visible | translateY(20px→0), opacity                   | 400ms    | 200ms  |
| Cards             | 15% visible | translateY(40px→0), opacity                   | 600ms    | stagger |
| Timeline nodes    | 50% visible | scale(0→1), fill color transition             | 300ms    | 0      |
| Tech nodes        | 30% visible | scale(0.8→1), opacity, border-glow            | 500ms    | stagger |
| Device mockups    | 25% visible | translateY(60px→0), opacity, perspective fix   | 800ms    | 200ms  |
| Philosophy text   | Sticky pin  | Cross-fade with scale (0.95→1)                | 400ms    | 0      |

### 6.5 Micro-Interactions

**Magnetic Buttons:**
- CTA buttons have a "magnetic" effect: when cursor is within 80px, button translates slightly toward cursor (max 6px).
- Implementation: track mouseMove position relative to button center, apply transform with lerp.
- On leave: spring back to origin.

**Hover Effects:**
```css
/* Cards */
.card:hover {
  transform: translateY(-4px);
  border-color: var(--border-default);
  box-shadow: var(--shadow-lg);
  transition: all 500ms var(--ease-out);
}

/* Links */
.link:hover {
  color: var(--accent-500);
  /* Animated underline from left to right */
  background-size: 100% 2px; /* from 0% 2px */
}

/* Tech Pills */
.pill:hover {
  border-color: var(--accent-500);
  color: var(--accent-300);
  background: var(--accent-subtle);
  transform: translateY(-2px);
}

/* Navigation links */
.nav-link:hover {
  color: var(--text-primary); /* from var(--text-secondary) */
  /* dot indicator scales in below */
}
```

**Cursor Effects (Desktop Only):**
- Custom cursor: replace default with a 12px circle outline (var(--accent-500), 1.5px border).
- On hovering interactive elements: cursor scales to 40px, becomes filled semi-transparent accent.
- Smooth following with lerp (0.15 factor) for trailing effect.
- Disable on touch devices.

### 6.6 Background Effects

**Animated Grid:**
```css
.hero-grid {
  background-image:
    linear-gradient(var(--border-subtle) 1px, transparent 1px),
    linear-gradient(90deg, var(--border-subtle) 1px, transparent 1px);
  background-size: 60px 60px;
  mask-image: radial-gradient(ellipse at center, black 30%, transparent 70%);
  opacity: 0.4;
  animation: gridShift 20s linear infinite;
}

@keyframes gridShift {
  0%   { background-position: 0 0; }
  100% { background-position: 60px 60px; }
}
```

**Gradient Orbs:**
- 2-3 large blurred circles (300-500px radius) with accent and complementary colors.
- Positioned absolutely, z-index behind content.
- Slow drift animation (transform translate, 15-25s duration, infinite).
- Very low opacity (0.05-0.15).

**Noise Texture Overlay:**
- Subtle SVG noise filter or CSS grain overlay.
- Applied to page background at 2-4% opacity.
- Adds cinematic film-grain texture.
- `mix-blend-mode: overlay;`

### 6.7 Reduced Motion

```css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}
```

All Framer Motion animations check `useReducedMotion()` and fall back to instant rendering.

---

## 7. Image & Visual Asset Requirements

### 7.1 Hero Image

**Primary hero visual — to be generated:**
- **Subject:** A software engineer (representing Abdraman) at a sleek modern workstation. Professional, confident posture. Dark environment with dramatic key lighting from screens.
- **Environment:** Clean, minimal desk setup. Ultra-wide monitor showing code/terminal. Secondary display or laptop showing a mobile app UI. Subtle ambient lighting in electric blue accent.
- **Style:** Photorealistic, Apple-product-photography aesthetic. Shallow depth of field. Deep blacks, rich contrast.
- **Dimensions:** 1200×1400px (portrait orientation for the right-side placement).
- **Format:** WebP with AVIF fallback, PNG source.

### 7.2 Project Mockups

For each project, generate device mockup screenshots:
- **Mobile:** iPhone 15-style frame (1170×2532px internal), showing app UI.
- **Style:** Clean, modern UI designs matching the portfolio's dark aesthetic.
- **Angle:** Slight perspective tilt for depth.

### 7.3 Technology Icons

Use simple SVG icons for the tech stack:
- React Native (atom symbol)
- Node.js (hexagon)
- MongoDB (leaf)
- MySQL (dolphin silhouette or cylinder)

**Style:** Monoline, 2px stroke, var(--text-tertiary) default, var(--accent-500) on hover.

### 7.4 Background Assets

- **Grid pattern:** Generated via CSS (no image needed).
- **Noise texture:** Inline SVG filter (no image needed).
- **Gradient orbs:** Pure CSS radial gradients.

### 7.5 Favicon

- Monogram "AIN" in a minimal square.
- Dark background, accent-colored text.
- Sizes: 16×16, 32×32, 180×180 (apple-touch-icon), and SVG for scalability.

---

## 8. Responsive Strategy

### Breakpoints

```css
/* Mobile First */
--bp-sm:  640px;   /* Small tablets, large phones (landscape) */
--bp-md:  768px;   /* Tablets */
--bp-lg:  1024px;  /* Small laptops, tablets (landscape) */
--bp-xl:  1280px;  /* Standard desktop */
--bp-2xl: 1536px;  /* Large screens */
```

### Desktop (≥ 1280px)

- Full cinematic experience.
- All animations active.
- Custom cursor enabled.
- Horizontal scrolling timeline in About.
- Split layouts in Hero and Projects.
- Sticky philosophy section.
- Floating tech icons.
- Maximum typography scale.

### Tablet (768px – 1279px)

- Navigation collapses to hamburger at < 1024px.
- Hero: stacked layout (image above text), reduced image size.
- Projects: single column, mockup above text.
- Timeline: still center-aligned but cards narrower.
- Philosophy: non-sticky, simple fade transitions.
- Custom cursor disabled.
- Floating icons reduced to 2-3.
- Grid background fades out.

### Mobile (< 768px)

- Fully stacked single-column layout.
- Typography scales down per mobile type scale.
- All animations simplified: fade + translateY only, shorter durations.
- No horizontal scrolling. About timeline becomes vertical.
- Device mockups scaled down, no perspective transforms.
- No custom cursor.
- No floating icons.
- Touch-optimized: larger tap targets (48px minimum), comfortable spacing.
- Navigation: full-screen overlay menu.
- Contact section: full-width buttons.
- Performance priority: no gradient orbs, no noise texture, minimal animations.

### Touch Considerations

```css
@media (hover: none) {
  /* Remove all hover-only effects */
  .magnetic-button { /* disable magnetic effect */ }
  .custom-cursor { display: none; }
  .card:hover { transform: none; } /* rely on :active instead */
}

@media (pointer: coarse) {
  /* Increase touch targets */
  .nav-link { padding: 12px 16px; }
  .cta-button { min-height: 48px; }
  .social-icon { min-width: 48px; min-height: 48px; }
}
```

---

## 9. Technical Architecture

### 9.1 Technology Stack

| Technology | Purpose | Reasoning |
|-----------|---------|-----------|
| **Next.js 14+** (App Router) | Framework | Server components for SEO, file-based routing, image optimization, excellent DX. |
| **TypeScript** | Language | Type safety, better refactoring, IDE support, professional standard. |
| **Tailwind CSS v4** | Styling | Utility-first for rapid iteration, design tokens via CSS variables, purges unused styles. |
| **Framer Motion** | Primary Animation | Declarative animation API, React-native integration, layout animations, scroll-triggered. |
| **GSAP** (ScrollTrigger) | Advanced Scroll | For complex scroll-pinning (philosophy sticky section), timeline-fill effects. |
| **Three.js / R3F** | 3D (minimal) | ONLY for subtle hero background effect if desired (animated mesh gradient). Keep optional. |
| **shadcn/ui** | UI Components | Pre-built accessible components (dialogs, tooltips) following Radix primitives. Customizable. |
| **Vercel** | Deployment | Zero-config for Next.js, edge functions, analytics, speed insights, global CDN. |

### 9.2 Project Structure

```
abdraman/
├── public/
│   ├── images/
│   │   ├── hero/
│   │   │   └── hero-portrait.webp
│   │   ├── projects/
│   │   │   ├── project-1-mockup.webp
│   │   │   ├── project-2-mockup.webp
│   │   │   └── project-3-mockup.webp
│   │   ├── icons/
│   │   │   ├── react-native.svg
│   │   │   ├── nodejs.svg
│   │   │   ├── mongodb.svg
│   │   │   └── mysql.svg
│   │   └── og-image.png
│   ├── fonts/
│   │   └── (self-hosted Inter & JetBrains Mono subsets)
│   ├── resume.pdf
│   └── favicon.svg
├── src/
│   ├── app/
│   │   ├── layout.tsx           ← Root layout (fonts, metadata, providers)
│   │   ├── page.tsx             ← Homepage (assembles all sections)
│   │   ├── globals.css          ← Design tokens, base styles, Tailwind config
│   │   └── not-found.tsx        ← Custom 404
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Navigation.tsx
│   │   │   ├── Footer.tsx
│   │   │   └── ScrollProgress.tsx
│   │   ├── sections/
│   │   │   ├── Hero.tsx
│   │   │   ├── About.tsx
│   │   │   ├── TechEcosystem.tsx
│   │   │   ├── Projects.tsx
│   │   │   ├── Experience.tsx
│   │   │   ├── Philosophy.tsx
│   │   │   └── Contact.tsx
│   │   ├── ui/
│   │   │   ├── Button.tsx
│   │   │   ├── Card.tsx
│   │   │   ├── TechPill.tsx
│   │   │   ├── SectionHeader.tsx
│   │   │   ├── DeviceMockup.tsx
│   │   │   ├── TimelineCard.tsx
│   │   │   ├── MagneticWrapper.tsx
│   │   │   └── AnimatedText.tsx
│   │   ├── effects/
│   │   │   ├── CustomCursor.tsx
│   │   │   ├── GridBackground.tsx
│   │   │   ├── GradientOrbs.tsx
│   │   │   ├── FloatingIcons.tsx
│   │   │   ├── DataFlowParticles.tsx
│   │   │   └── NoiseOverlay.tsx
│   │   └── providers/
│   │       ├── SmoothScrollProvider.tsx
│   │       └── AnimationProvider.tsx
│   ├── hooks/
│   │   ├── useInView.ts
│   │   ├── useMousePosition.ts
│   │   ├── useSmoothScroll.ts
│   │   ├── useReducedMotion.ts
│   │   └── useScrollProgress.ts
│   ├── lib/
│   │   ├── animations.ts        ← Framer Motion variants & transitions
│   │   ├── constants.ts         ← Site data (projects, experience, etc.)
│   │   └── utils.ts             ← Helper functions
│   └── types/
│       └── index.ts             ← TypeScript interfaces
├── tailwind.config.ts
├── next.config.js
├── tsconfig.json
├── package.json
└── plan.md                       ← This file
```

### 9.3 Data Architecture

All portfolio content is stored in `src/lib/constants.ts` as typed objects:

```typescript
interface Project {
  id: string;
  title: string;
  category: 'mobile' | 'web' | 'backend';
  description: string;
  technologies: string[];
  image: string;
  link?: string;
  caseStudy?: string;
}

interface Experience {
  id: string;
  type: 'work' | 'education';
  title: string;
  organization: string;
  logo?: string;
  period: string;
  description: string[];
  technologies?: string[];
}

interface TechNode {
  id: string;
  name: string;
  layer: 'presentation' | 'business' | 'persistence';
  icon: string;
  description: string;
  experience: string;
}

interface Philosophy {
  number: string;
  title: string;
  description: string;
}
```

### 9.4 SEO & Metadata

```typescript
// src/app/layout.tsx
export const metadata: Metadata = {
  title: 'Abdraman Ibrahim Nassour — Software Engineer',
  description: 'Professional Software Engineer building reliable digital products with React Native, Node.js, and modern technologies.',
  keywords: ['Software Engineer', 'React Native Developer', 'Node.js', 'Mobile Developer', 'Full Stack'],
  authors: [{ name: 'Abdraman Ibrahim Nassour' }],
  openGraph: {
    title: 'Abdraman Ibrahim Nassour — Software Engineer',
    description: 'Building reliable digital products with modern technologies.',
    url: 'https://abdraman.dev',
    siteName: 'Abdraman Ibrahim Nassour',
    images: [{ url: '/og-image.png', width: 1200, height: 630 }],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Abdraman Ibrahim Nassour — Software Engineer',
    description: 'Building reliable digital products with modern technologies.',
    images: ['/og-image.png'],
  },
  robots: { index: true, follow: true },
};
```

Include JSON-LD structured data (Person schema) matching the Reza inspiration.

---

## 10. Performance Requirements

### Targets

| Metric | Target | Strategy |
|--------|--------|----------|
| **LCP** | < 2.5s | Preload hero image, font-display: swap, above-the-fold SSR |
| **FID/INP** | < 100ms | Lazy-load heavy components, code-split animation libs |
| **CLS** | < 0.1 | Reserve space for images (aspect-ratio), font-size-adjust |
| **Lighthouse** | > 95 | All green scores across Performance, SEO, Accessibility, Best Practices |
| **Bundle** | < 150KB (initial JS) | Tree-shake, dynamic imports for GSAP/Three.js, no unused components |

### Image Strategy

```
Format Priority:  AVIF → WebP → PNG (using Next.js <Image> component)
Hero Image:       Preloaded, priority={true}, placeholder="blur"
Project Mockups:  Lazy loaded, width/height specified, blur placeholder
Icons:            Inline SVG (no network requests)
```

### Animation Performance

```
GPU-Accelerated Only:
  ✅ transform (translate, scale, rotate)
  ✅ opacity
  ✅ filter (blur, brightness)

NEVER Animate:
  ❌ width, height
  ❌ margin, padding
  ❌ top, left, right, bottom
  ❌ font-size
  ❌ border-width
```

### Code Splitting

```
Critical (eager):         Navigation, Hero, base styles
Deferred (dynamic):       About, TechEcosystem, Projects, Experience, Philosophy, Contact
Heavy (lazy + fallback):  GSAP ScrollTrigger, Three.js (if used), CustomCursor
```

---

## 11. Development Roadmap

### Phase 1 — Foundation (Days 1-2)

```
[ ] Initialize Next.js project with TypeScript + Tailwind CSS
[ ] Configure design system tokens in globals.css
[ ] Set up fonts (Inter, JetBrains Mono — self-hosted or Google Fonts)
[ ] Create base layout (layout.tsx) with metadata
[ ] Build Navigation component (glass effect, scroll behavior)
[ ] Build Footer component
[ ] Set up Framer Motion and animation utilities
[ ] Create reusable UI components (Button, Card, TechPill, SectionHeader)
[ ] Configure Vercel deployment
```

### Phase 2 — Hero & Core Sections (Days 3-5)

```
[ ] Generate hero portrait image
[ ] Build Hero section (layout, text content, CTAs, social links)
[ ] Implement hero load animation sequence
[ ] Create GridBackground and GradientOrbs effects
[ ] Build FloatingIcons component
[ ] Implement scroll indicator
[ ] Build About section (horizontal timeline cards)
[ ] Build SectionHeader component with animations
```

### Phase 3 — Signature Sections (Days 6-8)

```
[ ] Build TechEcosystem architecture visualization
[ ] Implement connection lines and data flow animation
[ ] Add hover interactions and tooltips
[ ] Generate project mockup images
[ ] Build Projects section (alternating layouts, device mockups)
[ ] Implement scroll-triggered project reveals
[ ] Build DeviceMockup component (CSS-only device frames)
```

### Phase 4 — Timeline & Philosophy (Days 9-10)

```
[ ] Build Experience timeline (center-aligned, animated line fill)
[ ] Build TimelineCard component
[ ] Implement scroll-progress line fill
[ ] Build Philosophy sticky section with GSAP ScrollTrigger
[ ] Implement philosophy cross-fade transitions
[ ] Build Contact section (cinematic ending)
```

### Phase 5 — Polish & Effects (Days 11-12)

```
[ ] Implement CustomCursor (desktop only)
[ ] Add MagneticWrapper to CTA buttons
[ ] Implement NoiseOverlay
[ ] Add reduced-motion fallbacks
[ ] Fine-tune all animation timings and easings
[ ] Mobile responsive testing and fixes
[ ] Cross-browser testing (Chrome, Firefox, Safari, Edge)
```

### Phase 6 — Performance & Launch (Days 13-14)

```
[ ] Lighthouse audit and optimizations
[ ] Image optimization (AVIF/WebP conversion, blur placeholders)
[ ] Bundle analysis and code splitting
[ ] SEO validation (meta tags, structured data, sitemap)
[ ] Accessibility audit (WCAG 2.1 AA)
[ ] OG image generation
[ ] Final Vercel deployment
[ ] Domain setup
```

---

## 12. Final User Experience Goal

When someone visits this website, this is the experience:

1. **The page loads** — a brief, elegant loading transition. The navigation materializes. Then the hero begins its cinematic reveal.

2. **The hero hits** — Abdraman's name appears line by line in massive, confident typography. The title "Software Engineer" settles below. A compelling portrait emerges on the right, with technology icons floating gently around it. The grid background subtly pulses. The visitor immediately thinks: *"This is premium."*

3. **They scroll** — smooth, intentional, with parallax depth. The About section tells a story through cards that slide through a timeline. It's not a wall of text — it's a journey.

4. **The Technology section stops them** — an architecture diagram comes alive. Nodes connect. Data pulses through lines. They hover over React Native and see real context. This isn't a skill list — it's a *system*. They think: *"This person thinks in architecture."*

5. **Projects appear like products** — large mockups with dramatic reveals. Each project feels like it could have its own landing page. The quality communicates competence.

6. **The timeline grounds the experience** — real experience, real education, presented with tasteful precision. The line fills as they scroll, giving a sense of progression.

7. **Philosophy resonates** — four statements, presented with cinematic weight. Clean architecture. Scalable systems. These aren't buzzwords — they're convictions.

8. **The closing invites action** — a warm, confident call to connect. The email is prominent. The resume is downloadable. Social links are accessible. The experience ends with the same quality it began with.

**The lasting impression:** *"This is someone who cares about craft. Someone I'd want building my product."*

---

> [!NOTE]
> This plan is designed to be comprehensive enough for an AI coding agent to build the entire portfolio from start to finish. Every design decision is documented, every animation is specified, every component is outlined. The developer should follow the phases sequentially, building from foundation to polish.

---

*Plan version: 1.0*
*Created: July 2026*
*For: Abdraman Ibrahim Nassour — Premium Portfolio Website*
