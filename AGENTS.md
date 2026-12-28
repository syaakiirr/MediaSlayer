# AGENTS.md

MEDIA SLAYER × EXMAG showcase: a multi-page campaign site for a USM Digital Communication team and their client EXMAG. It's a content-only site with no backend, database or forms.

## Stack

TanStack Start (React 19, TanStack Router, file-based routes) · Vite 8 · Tailwind CSS 4 · shadcn/ui (Radix) in `src/components/ui` · Material Symbols icons · Netlify deploy via `@netlify/vite-plugin-tanstack-start`.

## Key files

```
src/routes/__root.tsx        # HTML shell, fonts, icon subset, meta, SiteLayout
src/routes/index.tsx         # Home
src/routes/about.tsx         # About Us: mission, values, 7 members, supervisor
src/routes/kol.tsx           # KOL collaborations: Brader Carl, YiYang
src/routes/portfolio.tsx     # Reels, teasers, contest, ConvEx USM
src/routes/merchandise.tsx   # Merchandise
src/routes/contact.tsx       # Contact and social QR codes
src/content/site.ts          # Navigation and the EXMAG enquiry link
src/components/site/         # header, footer, Icon, ReelVideo
src/styles.css               # Design tokens
public/img/, public/media/   # Web-optimised photos (WebP), videos (MP4) and posters
```

## Conventions and decisions

- **The layout is a 1:1 port of the team's design reference** (six Stitch exports, 1280px wide). Keep its token names (`obsidian`, `light-*`, `text-headline-lg`, `gutter-*`), copy and spacing unless the team asks for a change.
- **Do not invent content.** Page copy lives in each route file and comes from the team.
- **Text size and `cn()`:** tailwind-merge doesn't know the custom `text-*` sizes and may drop one next to a text colour. Use plain class strings for them.
- **Icons:** use `<Icon name="…" />`. Only the names listed in `iconNames` in `__root.tsx` are downloaded.
- **Videos:** `<ReelVideo name="x" />` plays `public/media/x.mp4` with `x.webp` as its poster. Use H.264 MP4, because iPhone HEVC `.MOV` files don't play in every browser.
- Route files use `createFileRoute`. `src/routeTree.gen.ts` is generated, so don't edit it.
