# Project Structure Guide

A simple guide to how this portfolio project is organized, what every folder/file
does, and which ones are **required** for any new Next.js + Tailwind project.

---

## 1. Folder map

```
abdraman/
│
├── package.json          ✅ tools + commands (npm run dev, build...)
├── package-lock.json     ✅ exact tool versions (auto-generated)
├── next.config.ts        ✅ Next.js settings
├── tsconfig.json         ✅ TypeScript settings
├── postcss.config.mjs    ✅ connects Tailwind CSS
├── eslint.config.mjs     ⚙️ code-mistake rules (optional)
├── next-env.d.ts         ✅ TypeScript helper (auto-generated)
├── README.md / AGENTS.md / CLAUDE.md / plan.md   ❌ notes only (not code)
│
├── public/               ✅ files reachable by URL (images, CV)
│   ├── cv.pdf                → your CV (add this)
│   └── images/
│       ├── profile.jpg       → your photo (Contact section)
│       └── hero/hero.png     → hero image
│
└── src/
    │
    ├── app/                          ← the heart of the site
    │   ├── layout.tsx    ✅ wrapper around every page (fonts, theme, <html>)
    │   ├── page.tsx      ✅ the homepage — stacks all the sections
    │   ├── globals.css   ✅ global colors & styles
    │   └── favicon.ico   ⚙️ browser-tab icon
    │
    ├── components/                   ← reusable building blocks
    │   ├── sections/     → big page parts
    │   │   ├── Hero.tsx           (top intro + name + buttons)
    │   │   ├── About.tsx          (Who I Am / What I Do / My Mission)
    │   │   ├── TechEcosystem.tsx  (Skills cards)
    │   │   ├── Projects.tsx       (My Work)
    │   │   ├── Experience.tsx     (My Journey / education timeline)
    │   │   └── Contact.tsx        (photo + contact form)
    │   │
    │   ├── layout/       → parts on every page
    │   │   ├── Navigation.tsx     (top menu)
    │   │   └── Footer.tsx         (bottom)
    │   │
    │   ├── ui/           → small pieces reused everywhere
    │   │   ├── Button.tsx
    │   │   ├── Card.tsx
    │   │   ├── SectionHeader.tsx
    │   │   └── TechPill.tsx
    │   │
    │   └── effects/      → visual extras
    │       ├── CustomCursor.tsx
    │       ├── GradientOrbs.tsx
    │       ├── GridBackground.tsx
    │       └── FloatingIcons.tsx
    │
    ├── lib/                          ← helpers & data
    │   ├── constants.ts   → ALL your text/data (projects, skills, education)
    │   └── utils.ts       → small helper functions
    │
    └── types/
        └── index.ts       → describes the "shape" of your data (TypeScript)
```

Legend: ✅ required   ⚙️ optional   ❌ not code

---

## 2. What each area does (in one line)

| Area | Job |
|------|-----|
| **Root config files** | Set up the tools (Next.js, TypeScript, Tailwind) |
| **public/** | Store images & files you link by URL (e.g. `/images/profile.jpg`) |
| **src/app/** | The pages, the page wrapper, and global styles |
| **src/components/sections/** | The big visible parts of the page |
| **src/components/layout/** | Menu + footer shown on every page |
| **src/components/ui/** | Small reusable pieces (buttons, cards) |
| **src/components/effects/** | Decorative animations |
| **src/lib/constants.ts** | Your content lives here — edit text in ONE place |
| **src/lib/utils.ts** | Helper functions |
| **src/types/** | TypeScript data shapes |

---

## 3. The MINIMUM a new project needs

You cannot skip these when starting a fresh Next.js + Tailwind app:

```
my-project/
├── package.json          ← tools + commands
├── next.config.ts        ← Next.js settings
├── tsconfig.json         ← TypeScript settings
├── postcss.config.mjs    ← Tailwind connection
├── public/               ← images & files
└── src/
    └── app/
        ├── layout.tsx    ← page wrapper (REQUIRED)
        ├── page.tsx      ← the homepage (REQUIRED)
        └── globals.css   ← styles
```

Everything else (`components/`, `lib/`, `types/`, `effects/`) is **your own
organization** — not required by Next.js, but it keeps the project clean,
reusable, and easy to grow.

---

## 4. The easy way to start (don't build these by hand)

Run ONE command and Next.js creates the whole base for you:

```bash
npx create-next-app@latest my-project
```

It asks a few questions (TypeScript? Tailwind? `src/` folder?) and generates
everything. Then you only add your own `components/`, `lib/`, and content.

### Daily commands

| Command | What it does |
|---------|--------------|
| `npm install` | Install the tools (run once after cloning) |
| `npm run dev` | Start the site while working (http://localhost:3000) |
| `npm run build` | Build the final version for the internet |
| `npm run start` | Run the built version |
| `npm run lint` | Check code for mistakes |
