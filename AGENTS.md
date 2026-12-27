# AGENTS.md

MEDIA SLAYER portfolio: a multi-page creative-agency site for a USM Digital Communication team and their client EXMAG. It's a content-only site with no backend, database or forms.

## Stack

TanStack Start (React 19, TanStack Router, file-based routes) · Vite 8 · Tailwind CSS 4 · shadcn/ui (Radix) in `src/components/ui` · lucide-react icons · Netlify deploy via `@netlify/vite-plugin-tanstack-start`.

## Key files

```
src/content/site.ts          # SINGLE SOURCE OF TRUTH for all copy, placeholders, nav and links
src/routes/__root.tsx        # HTML shell, fonts, meta, SiteLayout (header, route wipe, page-enter, footer)
src/routes/index.tsx         # 01 Home: hero, intro, featured project, section index, strategy teaser
src/routes/about.tsx         # 02 About Us
src/routes/client.tsx        # 03 Our Client (EXMAG, AIDC, expanding solution panels)
src/routes/strategy.tsx      # 04 Strategy & Approach (5 anchored steps)
src/routes/social.tsx        # 05 Social portfolio: TikTok / Facebook / Threads mockups
src/routes/works.tsx         # 06 Creative works: filterable gallery + Dialog lightbox
src/routes/team.tsx          # 07 Team: 6 member cards
src/routes/contact.tsx       # 08 Contact
src/components/site/         # Brand components: header, footer, logo, page-hero, reveal, marquee, placeholder, section-label
src/styles.css               # Theme tokens + brand utilities (.reveal, .line-mask, .route-wipe, .marquee-track, .hatch, .grain)
public/img/                  # Generated brand visuals (hero, client-tech, strategy)
```

## Conventions and decisions

- **Do not invent content.** The team asked for no made-up company info, statistics, testimonials or projects. Anything unknown is an empty string in `site.ts` and renders through `MediaSlot` / `TextSlot` (in `components/site/placeholder.tsx`) as a visible "to be added" placeholder. Keep it that way. Core values on the About page are drawn from the team's own tagline and headline.
- **Colours:** use the theme tokens `ink`, `ink-2`, `paper`, `slay` (brand red), `slay-deep`, plus the shadcn tokens. Add the `dark` class to a section to flip the tokens to ink-on-dark. Don't use raw hex values in components.
- **Type:** `font-display` is Archivo at 125% width (extra wide, so keep headline `clamp()` minimums small enough for 360px screens), `font-serif` is Instrument Serif italic for tagline accents, and `font-mono` is used for labels and nav. Body text is Instrument Sans.
- **Motion:** `<Reveal>` fades content in on scroll using IntersectionObserver. It only hides content once the inline script has added `html.js`. The route wipe and page fade are keyed on pathname in `SiteLayout`. All motion respects `prefers-reduced-motion`.
- **Images:** reference images through `/.netlify/images?url=/img/<file>&w=<width>&fm=webp`. `MediaSlot` does this automatically when given a `src`.
- **Header:** the full nav shows at `lg` and up, and a full-screen Sheet menu is used below that. It hides on scroll down and shows on scroll up.
- Route files use `createFileRoute`. `src/routeTree.gen.ts` is generated, so don't edit it.

## Possible next steps

Replace the placeholders with real content, and optionally add a Netlify Forms contact form (see the `netlify-forms` skill) to `/contact`.
