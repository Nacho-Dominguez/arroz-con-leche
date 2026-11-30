# Nacho Dominguez — portfolio

Next.js 16 (App Router, Cache Components) + Tailwind v4. Deployed on Vercel.

```bash
npm install
npm run dev     # http://localhost:3000
npm run build && npm start
```

## ⚠️ Placeholder content

Everything in `data/site.ts` is **invented**: projects, metrics, quotes, experience,
email and social links. Placeholder art lives in `components/Placeholder.tsx`.
`robots: noindex` is set in `app/layout.tsx` until real work replaces it.

Before publishing for real:

1. `data/site.ts` → real `person.email`, `person.links`, `works`, `lab`, `experience`, `about`.
2. Replace `<Placeholder>` with real images/video (`next/image` or `<video>`), keeping the
   `<ViewTransition name="work-…">` wrapper on both the card and the case study hero so the morph keeps working.
3. Swap the initials avatar for a real photo.
4. Remove `robots` from `app/layout.tsx` and the "placeholder content" line in `colophon`.

## Where things live

| What | File |
| --- | --- |
| Content | `data/site.ts` |
| Home layout | `app/page.tsx` |
| Case study template (result → problem → decision → impact → owned / rejected → AI and me) | `app/work/[slug]/page.tsx` |
| Light/dark radial reveal (View Transitions) | `components/Controls.tsx` + bottom of `app/globals.css` |
| Synthesized UI sounds (Web Audio, no files) | `lib/sound.ts` |
| Horizontal work strip + arrows | `components/WorkStrip.tsx` |
| Card → case study morph | `components/WorkCard.tsx` + `.morph` rules in `globals.css` |

## Principles applied

From `GUIA-PORTFOLIO.md`: H1 says what I am; face and name visible; work visible
without scrolling; case studies open in one click; result first; what I owned / rejected /
what AI did; Lab separate from work; restraint plus one or two memorable interactions.

Motion (Emil Kowalski): custom ease-out curves, ≤400ms, movement via transform/opacity (filter and colour only for hover/blur),
`:active` scale on pressables, hover gated to `(hover: hover)`, reduced-motion respected.
Sounds play only on deliberate clicks and follow the visible mute toggle.
