# MEDIA SLAYER × EXMAG

> Scan smarter. Work better.

The campaign site for **MEDIA SLAYER**, a Digital Communication team from Universiti Sains Malaysia (USM), and its client **EXMAG (Exclusive Magnitude (M) Sdn Bhd)**. The layout follows the team's own design reference.

## Pages

| Page        | Path           | File                         |
| ----------- | -------------- | ---------------------------- |
| Home        | `/`            | `src/routes/index.tsx`       |
| About Us    | `/about`       | `src/routes/about.tsx`       |
| KOL         | `/kol`         | `src/routes/kol.tsx`         |
| Portfolio   | `/portfolio`   | `src/routes/portfolio.tsx`   |
| Merchandise | `/merchandise` | `src/routes/merchandise.tsx` |
| Contact     | `/contact`     | `src/routes/contact.tsx`     |

## Changing content

- **Text:** edit the page's file in `src/routes`.
- **Navigation and enquiry link:** edit `src/content/site.ts`.
- **Photos:** replace the matching WebP file in `public/img`.
- **Videos:** replace `public/media/<name>.mp4` (H.264) and its cover, `public/media/<name>.webp`.

## Tech

- TanStack Start (React 19, file-based routing) with Vite
- Tailwind CSS 4, with design tokens in `src/styles.css`
- Fonts from Google Fonts: Geist, DM Sans and Material Symbols
- Netlify hosting

## Run locally

```bash
pnpm install
pnpm dev
```
