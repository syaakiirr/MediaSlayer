# MEDIA SLAYER — Portfolio

> We don't just create content. We create with strategy, creativity and purpose.

The portfolio site for **MEDIA SLAYER**, a Digital Communication team from Universiti Sains Malaysia (USM). It presents the team, our client **EXMAG (Exclusive Magnitude (M) Sdn Bhd)**, our communication strategy, our social media content and our creative work. It uses a red, black and white creative-agency look.

## Pages

| # | Page | Path |
|---|------|------|
| 01 | Home | `/` |
| 02 | About Us | `/about` |
| 03 | Our Client (EXMAG) | `/client` |
| 04 | Strategy & Approach | `/strategy` |
| 05 | Social Media Portfolio (TikTok, Facebook, Threads) | `/social` |
| 06 | Creative Works | `/works` |
| 07 | Our Team | `/team` |
| 08 | Contact | `/contact` |

## Adding your content

All copy, placeholders and links live in **`src/content/site.ts`**. Empty strings show up on the site as clearly marked "to be added" placeholders. Fill them in, and they're replaced by your real content.

- **Photos and videos:** put files in `public/img/` (or `public/media/`), then set the matching `photo`, `media`, `video` or `poster` field to the path, e.g. `'/img/member-01.jpg'`. Images are resized and served as WebP automatically through the Netlify Image CDN. Videos (`.mp4`, `.webm`, `.mov`) play inline.
- **Team:** fill in `name`, `position`, `responsibilities` and `photo` for each of the six entries in `team`.
- **Social posts:** fill in `caption`, `objective`, `media` and `link` for each post under `social.tiktok`, `social.facebook` and `social.threads`. Add or remove posts as needed.
- **Creative works:** edit the `works` list. Each item has a `category` (used by the gallery filters) and a `shape` (`wide`, `tall` or `square`) for the grid layout.
- **About, client and strategy text:** fill in the empty fields such as `mission`, `vision`, `client.background` and the strategy hints.
- **Contact:** set `contact.email`, `contact.phone` and the social `url`s.

## Tech

- TanStack Start (React 19, file-based routing) with Vite
- Tailwind CSS 4, with theme colours in `src/styles.css`
- Fonts from Google Fonts: Archivo (expanded display), Instrument Sans, Instrument Serif and JetBrains Mono
- Netlify hosting and the Netlify Image CDN

## Run locally

```bash
pnpm install
netlify dev        # or: pnpm dev
```

## Roadmap

The site structure, design and every page are finished. What's left is content: the team's photos, videos, names, captions and contact details. If you want, a contact form (Netlify Forms) can be added to the Contact page later.
