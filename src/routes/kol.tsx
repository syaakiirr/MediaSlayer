import { Link, createFileRoute } from '@tanstack/react-router'
import { Icon } from '@/components/site/icon'
import { ReelVideo } from '@/components/site/reel-video'
import { EXMAG_CONTACT_URL } from '@/content/site'

export const Route = createFileRoute('/kol')({
  head: () => ({
    meta: [{ title: 'KOL Collaborations — MEDIA SLAYER × EXMAG' }],
  }),
  component: KolPage,
})

function KolPage() {
  return (
    <>
      <section className="bg-obsidian text-on-obsidian border-b border-dark-outline-variant">
        <div className="max-w-[1280px] mx-auto px-page-margin py-section-sm lg:py-section-lg flex flex-col gap-gutter-lg">
          <div className="flex flex-wrap items-center gap-gutter-sm">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-obsidian-surface border border-dark-outline-variant text-on-obsidian font-label text-label-sm uppercase tracking-wider">
              <span
                className="w-2 h-2 rounded-full bg-brand-red"
                aria-hidden="true"
              ></span>
              <span>Key Opinion Leaders</span>
            </span>
            <span className="font-label text-label-sm text-on-obsidian-muted uppercase tracking-wider">
              MEDIA SLAYER × EXMAG
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-end">
            <div className="lg:col-span-8 flex flex-col gap-gutter-md">
              <h1 className="font-display text-display-xl-mobile md:text-display-xl text-on-obsidian text-balance uppercase">
                KOL{' '}
                <span className="text-light-inverse-primary">
                  COLLABORATIONS
                </span>
              </h1>
              <p className="font-body italic text-body-lg text-on-obsidian-muted max-w-prose text-pretty">
                Partnering with Malaysian creators across TikTok and Instagram
                to bring EXMAG's smart scanning and AIDC technology into
                everyday storytelling.
              </p>
            </div>
            <div className="lg:col-span-4 flex lg:justify-end">
              <div className="bg-obsidian-surface border border-dark-outline-variant rounded-md px-gutter-lg py-gutter-md flex items-center gap-gutter-lg shadow-lg shadow-black/40">
                <div className="flex flex-col">
                  <span className="font-headline text-headline-md text-on-obsidian tabular-nums">
                    2
                  </span>
                  <span className="font-label text-label-sm text-on-obsidian-muted uppercase tracking-wider">
                    Creators
                  </span>
                </div>
                <div
                  className="h-10 w-px bg-dark-outline-variant"
                  aria-hidden="true"
                ></div>
                <div className="flex flex-col">
                  <span className="font-headline text-headline-md text-light-inverse-primary">
                    TikTok &amp; IG
                  </span>
                  <span className="font-label text-label-sm text-on-obsidian-muted uppercase tracking-wider">
                    Platforms
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-light-surface text-light-on-surface border-b border-light-outline-variant">
        <div className="max-w-[1280px] mx-auto px-page-margin py-section-sm lg:py-section-lg grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-5 flex justify-center">
            <div className="w-full max-w-[340px] aspect-[9/16] bg-obsidian rounded-md overflow-hidden border border-light-outline-variant shadow-xl">
              <ReelVideo
                name="kol-brader-carl"
                label="Brader Carl KOL collaboration"
              />
            </div>
          </div>

          <div className="lg:col-span-7 flex flex-col gap-gutter-lg">
            <div className="flex flex-col gap-gutter-sm">
              <span className="font-label text-label-sm text-light-primary uppercase tracking-wider">
                KOL Collaboration • TikTok • 1:07
              </span>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface text-balance">
                Brader Carl (@bradercarl)
              </h2>
              <p className="font-body italic text-body-lg text-light-on-surface-variant max-w-prose text-pretty">
                Partnering with Malaysian TikTok creator Brader Carl to amplify
                EXMAG's campaign presence and connect with broader audiences
                through authentic, relatable short-form video storytelling.
              </p>
            </div>

            <div className="bg-light-surface-container-low border border-light-outline-variant rounded-md overflow-hidden grid grid-cols-1 sm:grid-cols-12 items-center shadow-md">
              <div className="sm:col-span-7 bg-obsidian border-b sm:border-b-0 sm:border-r border-light-outline-variant overflow-hidden">
                <img
                  src="/img/kol-brader-carl-profile.webp"
                  alt="Brader Carl (@bradercarl) TikTok profile showing 53K followers and 1.4M likes"
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
              <div className="sm:col-span-5 p-gutter-lg flex flex-col gap-gutter-md">
                <div className="flex flex-col gap-gutter-xs">
                  <span className="font-headline text-headline-md text-light-on-surface tabular-nums">
                    53K
                  </span>
                  <span className="font-label text-label-sm text-light-on-surface-variant uppercase tracking-wider">
                    TikTok Followers
                  </span>
                </div>
                <div className="flex flex-col gap-gutter-xs pt-gutter-sm border-t border-light-outline-variant">
                  <span className="font-headline text-headline-md text-light-primary tabular-nums">
                    1.4M
                  </span>
                  <span className="font-label text-label-sm text-light-on-surface-variant uppercase tracking-wider">
                    Total Profile Likes
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-light-surface-container-low text-light-on-surface border-b border-light-outline-variant">
        <div className="max-w-[1280px] mx-auto px-page-margin py-section-sm lg:py-section-lg flex flex-col gap-gutter-xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
            <div className="lg:col-span-6 flex flex-col gap-gutter-sm">
              <span className="font-label text-label-sm text-light-primary uppercase tracking-wider">
                KOL Collaboration • 5-Slide Instagram Carousel
              </span>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface text-balance">
                YiYang (@yiyang.zip)
              </h2>
              <p className="font-body italic text-body-lg text-light-on-surface-variant max-w-prose text-pretty">
                Collaborating with Malaysian illustrator YiYang on a 5-slide
                original illustrated Instagram carousel—&#34;How to Use Barcodes
                in Artist Alley&#34;—showing independent artists and small
                businesses how barcode scanning speeds up checkout and inventory
                tracking.
              </p>
            </div>

            <div className="lg:col-span-6 bg-light-surface border border-light-outline-variant rounded-md overflow-hidden grid grid-cols-1 sm:grid-cols-12 items-center shadow-md">
              <div className="sm:col-span-7 bg-light-surface border-b sm:border-b-0 sm:border-r border-light-outline-variant overflow-hidden">
                <img
                  src="/img/yiyang-profile.webp"
                  alt="YiYang (@yiyang.zip) Instagram profile showing 65 posts and 2,589 followers"
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
              <div className="sm:col-span-5 p-gutter-lg flex flex-col gap-gutter-md">
                <div className="flex flex-col gap-gutter-xs">
                  <span className="font-headline text-headline-md text-light-on-surface tabular-nums">
                    2,589
                  </span>
                  <span className="font-label text-label-sm text-light-on-surface-variant uppercase tracking-wider">
                    Instagram Followers
                  </span>
                </div>
                <div className="flex flex-col gap-gutter-xs pt-gutter-sm border-t border-light-outline-variant">
                  <span className="font-headline text-headline-md text-light-primary tabular-nums">
                    65
                  </span>
                  <span className="font-label text-label-sm text-light-on-surface-variant uppercase tracking-wider">
                    Instagram Posts
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-gutter-md items-stretch">
            <article className="bg-light-surface border border-light-outline-variant rounded-md overflow-hidden flex flex-col shadow-md hover:shadow-lg transition-shadow duration-state-change">
              <div className="aspect-[4/5] w-full bg-obsidian overflow-hidden">
                <img
                  src="/img/yiyang-slide-1.webp"
                  alt="MEDIA SLAYERS x YiYang Instagram carousel slide 1: How to Use Barcodes in Artist Alley"
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
              <div className="px-gutter-md py-gutter-sm border-t border-light-outline-variant flex items-center justify-between">
                <span className="font-label text-label-sm text-light-on-surface-variant uppercase tracking-wider">
                  Slide 01 • Cover
                </span>
              </div>
            </article>

            <article className="bg-light-surface border border-light-outline-variant rounded-md overflow-hidden flex flex-col shadow-md hover:shadow-lg transition-shadow duration-state-change">
              <div className="aspect-[4/5] w-full bg-obsidian overflow-hidden">
                <img
                  src="/img/yiyang-slide-2.webp"
                  alt="MEDIA SLAYERS x YiYang Instagram carousel slide 2: What are barcodes and why should you use it"
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
              <div className="px-gutter-md py-gutter-sm border-t border-light-outline-variant flex items-center justify-between">
                <span className="font-label text-label-sm text-light-on-surface-variant uppercase tracking-wider">
                  Slide 02 • Explainer
                </span>
              </div>
            </article>

            <article className="bg-light-surface border border-light-outline-variant rounded-md overflow-hidden flex flex-col shadow-md hover:shadow-lg transition-shadow duration-state-change">
              <div className="aspect-[4/5] w-full bg-obsidian overflow-hidden">
                <img
                  src="/img/yiyang-slide-3.webp"
                  alt="MEDIA SLAYERS x YiYang Instagram carousel slide 3: So... how can I make barcodes? Steps 1 and 2"
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
              <div className="px-gutter-md py-gutter-sm border-t border-light-outline-variant flex items-center justify-between">
                <span className="font-label text-label-sm text-light-on-surface-variant uppercase tracking-wider">
                  Slide 03 • Setup
                </span>
              </div>
            </article>

            <article className="bg-light-surface border border-light-outline-variant rounded-md overflow-hidden flex flex-col shadow-md hover:shadow-lg transition-shadow duration-state-change">
              <div className="aspect-[4/5] w-full bg-obsidian overflow-hidden">
                <img
                  src="/img/yiyang-slide-4.webp"
                  alt="MEDIA SLAYERS x YiYang Instagram carousel slide 4: Save the barcode, scan it and done! Steps 3 and 4"
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
              <div className="px-gutter-md py-gutter-sm border-t border-light-outline-variant flex items-center justify-between">
                <span className="font-label text-label-sm text-light-on-surface-variant uppercase tracking-wider">
                  Slide 04 • Scan
                </span>
              </div>
            </article>

            <article className="bg-light-surface border border-light-outline-variant rounded-md overflow-hidden flex flex-col shadow-md hover:shadow-lg transition-shadow duration-state-change">
              <div className="aspect-[4/5] w-full bg-obsidian overflow-hidden">
                <img
                  src="/img/yiyang-slide-5.webp"
                  alt="MEDIA SLAYERS x YiYang Instagram carousel slide 5: Thank you and happy boothing, follow Media Slayers and EXMAG"
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
              <div className="px-gutter-md py-gutter-sm border-t border-light-outline-variant flex items-center justify-between">
                <span className="font-label text-label-sm text-light-on-surface-variant uppercase tracking-wider">
                  Slide 05 • Outro
                </span>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className="bg-light-surface text-light-on-surface">
        <div className="max-w-[1280px] mx-auto px-page-margin py-section-sm lg:py-section-lg flex flex-col md:flex-row items-start md:items-center justify-between gap-gutter-xl">
          <div className="flex flex-col gap-gutter-sm max-w-prose">
            <span className="font-label text-label-sm text-light-primary uppercase tracking-wider">
              SEE THE LINE, REMEMBER EXMAG EVERY TIME.
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface uppercase">
              Explore more from the campaign.
            </h2>
            <p className="font-body italic text-body-md text-light-on-surface-variant text-pretty">
              See our video reels, ConvEx USM recap, and EXMAG's AIDC product
              lineup, or reach out directly for business enquiries.
            </p>
            <div className="pt-gutter-xs flex flex-wrap items-center gap-gutter-sm">
              <span className="font-label text-label-sm text-light-on-surface uppercase tracking-wider">
                Enquiries Link:
              </span>
              <a
                href={EXMAG_CONTACT_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-body text-body-md font-medium text-light-primary underline underline-offset-4 hover:text-brand-red transition-colors break-all"
              >
                <span>https://ex-mag.com/contact/</span>
                <Icon name="open_in_new" className="text-title-sm" />
              </a>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-gutter-md">
            <Link
              to="/portfolio"
              className="inline-flex items-center justify-center gap-gutter-sm bg-light-primary text-light-on-primary px-gutter-lg py-3.5 rounded-sm font-label text-label-lg uppercase tracking-wider transition-colors duration-state-change ease-state-change hover:bg-brand-red focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
            >
              <span>View Portfolio</span>
            </Link>

            <a
              href={EXMAG_CONTACT_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-gutter-sm bg-obsidian-surface text-on-obsidian border border-obsidian px-gutter-lg py-3.5 rounded-sm font-label text-label-lg uppercase tracking-wider transition-colors duration-state-change ease-state-change hover:bg-obsidian focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-obsidian"
            >
              <span>Contact EXMAG</span>
            </a>
          </div>
        </div>
      </section>
    </>
  )
}
