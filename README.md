# Guardian Mode — YouTube × DPDP Act 2023

**Vedantu · Product Management Intern case study.**
Bringing YouTube (India) into line with India's Digital Personal Data Protection (DPDP) Act, 2023 — focused on the highest-stakes slice: **verifiable parental consent and a safe, non-tracking experience for under-18s (§9)**, wrapped by the consent experience (§5–6) and data rights (§8, §11–13).

This repo contains both deliverables:

| # | Deliverable | Location | What it is |
|---|-------------|----------|------------|
| 1 | **Product Thinking Deck** | `deck/index.html` → `Guardian-Mode-Deck.pdf` | A 12-slide designed deck (16:9), print-ready to PDF |
| 2 | **Clickable Prototype** | `prototype/` | A React + Vite app, deployable to Vercel — the end-to-end happy path |

---

## 2 · Clickable Prototype

An interactive, phone-framed walkthrough of the full happy path:

> **Sign in → Age declaration → Age assurance → Nominate parent → Hand-off → Parent notice (EN/HI) → OTP verify → Granular consent → Consent receipt → Child-Safe Mode → Safe feed → Parent Dashboard (rights & withdrawal)**

A live **DPDP context rail** sits beside the phone, mapping each screen to the exact Act section it satisfies, plus a progress tracker.

### Run locally

```bash
cd prototype
npm install
npm run dev          # opens http://localhost:5173
```

### Build

```bash
npm run build        # outputs static site to prototype/dist
npm run preview      # preview the production build
```

### Deploy to Vercel (recommended — for the submission link)

**Option A — dashboard (no CLI):**
1. Push this repo to GitHub.
2. On [vercel.com](https://vercel.com) → **Add New → Project** → import the repo.
3. Set **Root Directory** to `prototype`. Vercel auto-detects Vite (build `npm run build`, output `dist`).
4. **Deploy.** You'll get a `https://<name>.vercel.app` link — that's your Prototype link.

**Option B — CLI:**
```bash
cd prototype
npx vercel --prod
```

> Also works on Netlify (build `npm run build`, publish `dist`), Cloudflare Pages, or GitHub Pages.

### Tech
- **React 18 + Vite 5** — zero UI-library dependencies; the entire design system is hand-written CSS (`src/styles.css`) so the build is fast and reproducible.
- Fully responsive: the rail stacks under the phone on narrow screens.

---

## 1 · Product Thinking Deck

`deck/index.html` is a self-contained, print-optimised 16:9 deck (no build step, no dependencies — just fonts from Google Fonts).

### Export to PDF (any one of these)

**Easiest — browser print:**
1. Open `deck/index.html` in Chrome or Edge.
2. `Ctrl/Cmd + P` → **Destination: Save as PDF** → **Layout: Landscape** → **Margins: None** → enable **Background graphics** → Save as `Guardian-Mode-Deck.pdf`.

**Automated (headless Chrome), from the repo root:**
```bash
# macOS
"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" \
  --headless --disable-gpu --no-pdf-header-footer \
  --print-to-pdf="Guardian-Mode-Deck.pdf" \
  "deck/index.html"

# Windows (PowerShell)
& "C:\Program Files\Google\Chrome\Application\chrome.exe" `
  --headless --disable-gpu --no-pdf-header-footer `
  --print-to-pdf="Guardian-Mode-Deck.pdf" "deck/index.html"
```

The page CSS already sets `@page { size: 1280px 720px; margin: 0 }`, so each slide becomes one clean landscape page.

### What's inside (12 slides)
1. Cover
2. Problem Statement + assumptions
3. The DPDP Act, translated into product duties (one-view table)
4. User — Priya (guardian), Aarav (teen), mis-flagged adult
5. Current Experience + gap analysis
6. Section divider — the proposal
7. Proposed Solution (4-step flow + alternatives rejected)
8. Metrics + Success Criteria (North Star + supporting + guardrails)
9. Diagnostic Thinking (NSM drops 15% — hypothesis tree)
10. Dashboard (mock data, trend + segmentation)
11. Rollout Plan (rings + the A/B-testability caveat)
12. Risks & Trade-offs + close

---

## Scope & assumptions (explicit)

- **"Child" = under 18** per DPDP §2(f) — not 13.
- Designed to the Act **as passed**; no reliance on a future §9(4)/9(5) carve-out.
- YouTube treated as a **Significant Data Fiduciary** (§10).
- **Recommendations + ad personalisation = "behavioural monitoring"** under §9(3) — the conservative reading.
- India users only (§3). **Mock data**; metric targets are illustrative.

## Key DPDP sections referenced
`§2(f)` child · `§3` application · `§5` notice · `§6` consent (incl. §6(4) withdrawal, §6(10) burden of proof) · `§7` legitimate uses · `§8(7)` erasure · **`§9` children's data** · `§10` Significant Data Fiduciary · `§11–13` access/correction/erasure/grievance · **Schedule** penalties (§9 breach → ₹200 cr).

---

*Built for the Vedantu PM Intern case study. Every design decision maps to a specific clause of the DPDP Act, 2023 — ready to defend in the discussion round.*
