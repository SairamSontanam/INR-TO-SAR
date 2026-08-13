# Gold Tracker — Phase 1

A mobile-first app comparing gold prices in India (INR) and Saudi Arabia
(SAR), and the INR/SAR exchange rate between them.

This is **Phase 1 only**: project setup and the UI shell. There is no
live data yet — every number you see is a placeholder (`—`). That's
expected. Phase 2 connects the real gold price API, Phase 3 connects
the real exchange rate.

## What's in this phase

- A working Next.js + TypeScript + Tailwind project
- All 7 sections as real, navigable pages: Dashboard, Live, Charts,
  Compare, Investment, History, Settings
- A bottom tab bar (mobile) that works on desktop too
- Full dark mode / light mode — toggle it from the top-right icon, or
  from Settings. This part is fully functional right now.
- The shared TypeScript types the rest of the app will build on
  (`lib/types.ts`)

## 1. Install Node.js (one-time, skip if you already have it)

Download the **LTS** version from [nodejs.org](https://nodejs.org) and
run the installer. This gives you both `node` and `npm`.

To check it worked, open a terminal (Terminal on Mac, Command Prompt or
PowerShell on Windows) and run:

```
node -v
npm -v
```

Both should print a version number.

## 2. Install the project's dependencies

Unzip this project, then in your terminal:

```
cd path/to/gold-tracker
npm install
```

This downloads Next.js, React, Tailwind, and the other libraries listed
in `package.json` into a `node_modules` folder. It can take a minute.

## 3. Run it

```
npm run dev
```

Leave that running, then open **http://localhost:3000** in your
browser. On your phone, you can use your computer's local network IP
instead (the terminal output shows this as `Network:` when you run
`npm run dev`), as long as your phone is on the same Wi-Fi.

## 4. How to test this phase

- Tap through all 7 tabs at the bottom — each should load without
  errors.
- Tap the sun/moon icon (top right) — the whole app should switch
  between dark and light instantly.
- Resize your browser window narrow (or open on your phone) — the
  layout should stay clean and centered, mobile-first.
- Nothing should show real prices yet — placeholders (`—`) are correct
  for this phase.

## About `.env.example`

You don't need to touch this yet. It documents which environment
variables later phases will need (a gold price key if we ever switch
providers, Supabase credentials in Phase 5) and exactly where they'll
come from. When the time comes, you'll copy it to `.env.local` and
fill in real values there — `.env.local` is already excluded from Git
in `.gitignore`, so a real key never gets committed or uploaded.

## Project structure

```
gold-tracker/
├── app/
│   ├── layout.tsx        ← app shell: fonts, theme, top bar, bottom nav
│   ├── page.tsx           ← Dashboard
│   ├── live/page.tsx
│   ├── charts/page.tsx
│   ├── compare/page.tsx
│   ├── investment/page.tsx
│   ├── history/page.tsx
│   └── settings/page.tsx
├── components/            ← shared UI pieces (Card, BottomNav, etc.)
├── lib/
│   └── types.ts           ← shared TypeScript types for price data
├── .env.example            ← template for future API keys — no real keys here
└── package.json
```

## Next: Phase 2

Once you've run this and it looks right, tell me and I'll build Phase
2 — connecting the real gold price API (`gold-api.com`), server-side,
with the numbers finally replacing the `—` placeholders on the
Dashboard.
