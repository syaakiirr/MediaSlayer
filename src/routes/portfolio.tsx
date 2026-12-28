import { createFileRoute } from '@tanstack/react-router'
import { Icon } from '@/components/site/icon'
import { ReelVideo } from '@/components/site/reel-video'
import { EXMAG_CONTACT_URL } from '@/content/site'

export const Route = createFileRoute('/portfolio')({
  head: () => ({ meta: [{ title: 'Portfolio — MEDIA SLAYER × EXMAG' }] }),
  component: PortfolioPage,
})

function PortfolioPage() {
  return (
    <>
      <section className="bg-obsidian text-on-obsidian border-b border-dark-outline-variant">
        <div className="max-w-[1280px] mx-auto px-page-margin py-section-sm lg:py-section-lg flex flex-col gap-gutter-md">
          <div>
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-obsidian-surface border border-dark-outline-variant text-on-obsidian font-label text-label-sm uppercase tracking-wider">
              <span
                className="w-2 h-2 rounded-full bg-brand-red"
                aria-hidden="true"
              ></span>
              <span>MEDIA SLAYER × EXMAG</span>
            </span>
          </div>

          <h1 className="font-display text-display-lg-mobile md:text-display-lg text-on-obsidian uppercase text-balance">
            Creative Content{' '}
            <span className="text-light-inverse-primary">Portfolio</span>
          </h1>

          <p className="font-body italic text-body-lg text-on-obsidian-muted max-w-prose text-pretty">
            Short-form vertical reels, educational storytelling, and
            trend-driven digital campaigns produced by MEDIA SLAYER to elevate
            EXMAG's AIDC solutions across Threads, LinkedIn, and Facebook.
          </p>

          <div className="pt-gutter-sm flex items-center gap-gutter-sm">
            <span
              className="w-8 h-0.5 bg-brand-red inline-block"
              aria-hidden="true"
            ></span>
            <span className="font-label text-label-sm text-on-obsidian uppercase tracking-wider">
              SEE THE LINE, REMEMBER EXMAG EVERY TIME.
            </span>
          </div>
        </div>
      </section>

      <section className="bg-light-surface text-light-on-surface border-b border-light-outline-variant">
        <div className="max-w-[1280px] mx-auto px-page-margin py-section-sm lg:py-section-lg grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-5 flex justify-center">
            <div className="w-full max-w-[340px] aspect-[9/16] bg-obsidian rounded-md overflow-hidden border border-light-outline-variant shadow-xl">
              <ReelVideo
                name="still-managing-manually"
                label="Still Managing Everything Manually?"
              />
            </div>
          </div>

          <div className="lg:col-span-7 flex flex-col gap-gutter-md">
            <span className="font-label text-label-sm text-light-primary uppercase tracking-wider">
              Featured Campaign Reel • 0:40
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface uppercase text-balance">
              Still Managing Everything Manually?
            </h2>
            <p className="font-body italic text-body-lg text-light-on-surface-variant max-w-prose text-pretty">
              Opening with the everyday friction of manual spreadsheets and
              paperwork, this flagship reel introduces EXMAG's automated
              identification and data capture (AIDC) solutions as the practical
              upgrade for modern businesses.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-gutter-md pt-gutter-sm border-t border-light-outline-variant">
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-sm text-light-on-surface-variant uppercase">
                  Format
                </span>
                <span className="font-title text-title-md text-light-on-surface">
                  9:16 Vertical Reel
                </span>
              </div>
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-sm text-light-on-surface-variant uppercase">
                  Focus
                </span>
                <span className="font-title text-title-md text-light-on-surface">
                  EXMAG AIDC Awareness
                </span>
              </div>
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-sm text-light-on-surface-variant uppercase">
                  Duration
                </span>
                <span className="font-title text-title-md text-light-on-surface tabular-nums">
                  40 Seconds
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-light-surface-container-low text-light-on-surface border-b border-light-outline-variant">
        <div className="max-w-[1280px] mx-auto px-page-margin py-section-sm lg:py-section-lg flex flex-col gap-gutter-xl">
          <div className="flex flex-col gap-gutter-xs max-w-prose">
            <span className="font-label text-label-sm text-light-primary uppercase tracking-wider">
              Short-Form Series • 6 Reels
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface uppercase">
              Social Media Reels
            </h2>
            <p className="font-body italic text-body-md text-light-on-surface-variant text-pretty">
              Relatable workplace skits, team culture moments, and
              curiosity-driven hooks crafted to build organic reach and audience
              engagement.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-gutter-lg items-stretch">
            <article className="h-full flex flex-col justify-between bg-light-surface border border-light-outline-variant rounded-md overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-state-change">
              <div>
                <div className="aspect-[9/16] bg-obsidian border-b border-light-outline-variant overflow-hidden">
                  <ReelVideo
                    name="last-week-of-the-month"
                    label="Last Week of the Month"
                  />
                </div>
                <div className="p-gutter-lg flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-sm text-light-primary uppercase tracking-wider">
                    POV Skit • 0:45
                  </span>
                  <h3 className="font-title text-title-lg text-light-on-surface">
                    Last Week of the Month
                  </h3>
                  <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                    Relatable sales-team POV highlighting EXMAG printer
                    inquiries and end-of-month hustle.
                  </p>
                </div>
              </div>
            </article>

            <article className="h-full flex flex-col justify-between bg-light-surface border border-light-outline-variant rounded-md overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-state-change">
              <div>
                <div className="aspect-[9/16] bg-obsidian border-b border-light-outline-variant overflow-hidden">
                  <ReelVideo name="trust-fall" label="Trust Fall" />
                </div>
                <div className="p-gutter-lg flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-sm text-light-primary uppercase tracking-wider">
                    Team Trend • 0:14
                  </span>
                  <h3 className="font-title text-title-lg text-light-on-surface">
                    Trust Fall
                  </h3>
                  <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                    Lighthearted team-building trend reel showcasing MEDIA
                    SLAYER's behind-the-scenes chemistry.
                  </p>
                </div>
              </div>
            </article>

            <article className="h-full flex flex-col justify-between bg-light-surface border border-light-outline-variant rounded-md overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-state-change">
              <div>
                <div className="aspect-[9/16] bg-obsidian border-b border-light-outline-variant overflow-hidden">
                  <ReelVideo
                    name="dont-get-caught"
                    label="Don&#x27;t Get Caught"
                  />
                </div>
                <div className="p-gutter-lg flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-sm text-light-primary uppercase tracking-wider">
                    Crew Reel • 0:12
                  </span>
                  <h3 className="font-title text-title-lg text-light-on-surface">
                    Don't Get Caught
                  </h3>
                  <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                    High-energy group challenge reel bringing personality and
                    shareability to the campaign feed.
                  </p>
                </div>
              </div>
            </article>

            <article className="h-full flex flex-col justify-between bg-light-surface border border-light-outline-variant rounded-md overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-state-change">
              <div>
                <div className="aspect-[9/16] bg-obsidian border-b border-light-outline-variant overflow-hidden">
                  <ReelVideo
                    name="tell-me-something"
                    label="Tell Me Something I Don&#x27;t Know"
                  />
                </div>
                <div className="p-gutter-lg flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-sm text-light-primary uppercase tracking-wider">
                    Hook Reel • 0:11
                  </span>
                  <h3 className="font-title text-title-lg text-light-on-surface">
                    Tell Me Something I Don't Know
                  </h3>
                  <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                    Fast-paced educational opener built to spark curiosity and
                    drive comments across Threads.
                  </p>
                </div>
              </div>
            </article>

            <article className="h-full flex flex-col justify-between bg-light-surface border border-light-outline-variant rounded-md overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-state-change">
              <div>
                <div className="aspect-[9/16] bg-obsidian border-b border-light-outline-variant overflow-hidden">
                  <ReelVideo name="scan-didnt-work" label="Scan Didn't Work?" />
                </div>
                <div className="p-gutter-lg flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-sm text-light-primary uppercase tracking-wider">
                    Problem &amp; Solution • 0:41
                  </span>
                  <h3 className="font-title text-title-lg text-light-on-surface">
                    Scan Didn't Work?
                  </h3>
                  <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                    Everyday rescanning frustrations at the counter, answered
                    with Argox wireless barcode scanners available through
                    EXMAG.
                  </p>
                </div>
              </div>
            </article>

            <article className="h-full flex flex-col justify-between bg-light-surface border border-light-outline-variant rounded-md overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-state-change">
              <div>
                <div className="aspect-[9/16] bg-obsidian border-b border-light-outline-variant overflow-hidden">
                  <ReelVideo
                    name="have-you-met-exmag"
                    label="Have You Met EXMAG?"
                  />
                </div>
                <div className="p-gutter-lg flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-sm text-light-primary uppercase tracking-wider">
                    Brand Intro • 0:22
                  </span>
                  <h3 className="font-title text-title-lg text-light-on-surface">
                    Have You Met EXMAG?
                  </h3>
                  <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                    Conversational 9:16 introduction reel bringing EXMAG's brand
                    story and smart scanning focus to social feeds.
                  </p>
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className="bg-light-surface text-light-on-surface border-b border-light-outline-variant">
        <div className="max-w-[1280px] mx-auto px-page-margin py-section-sm lg:py-section-lg flex flex-col gap-gutter-xl">
          <div className="flex flex-col gap-gutter-xs max-w-prose">
            <span className="font-label text-label-sm text-light-primary uppercase tracking-wider">
              Launch &amp; Community Activation
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface uppercase">
              Campaign Teaser &amp; Contest
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
            <div className="lg:col-span-7 flex flex-col gap-gutter-lg">
              <article className="bg-light-surface-container-low border border-light-outline-variant rounded-md overflow-hidden flex flex-col shadow-md hover:shadow-lg transition-shadow duration-state-change">
                <div className="aspect-video w-full bg-obsidian border-b border-light-outline-variant overflow-hidden">
                  <ReelVideo
                    name="teaser-01"
                    label="EXMAG × MEDIA SLAYER Campaign Teaser"
                  />
                </div>
                <div className="p-gutter-lg flex flex-col gap-gutter-sm">
                  <span className="font-label text-label-sm text-light-primary uppercase tracking-wider">
                    Motion Teaser 01 • 0:15
                  </span>
                  <h3 className="font-title text-title-lg text-light-on-surface">
                    EXMAG × MEDIA SLAYER Campaign Teaser
                  </h3>
                  <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                    A 15-second kinetic barcode motion teaser crafted to build
                    anticipation ahead of our digital campaign launch and
                    community activities.
                  </p>
                </div>
              </article>

              <article className="bg-light-surface-container-low border border-light-outline-variant rounded-md overflow-hidden flex flex-col shadow-md hover:shadow-lg transition-shadow duration-state-change">
                <div className="aspect-video w-full bg-obsidian border-b border-light-outline-variant overflow-hidden">
                  <ReelVideo
                    name="teaser-02"
                    label="Scan Smarter: Argox Hardware Teaser"
                  />
                </div>
                <div className="p-gutter-lg flex flex-col gap-gutter-sm">
                  <span className="font-label text-label-sm text-light-primary uppercase tracking-wider">
                    Motion Teaser 02 • 0:15
                  </span>
                  <h3 className="font-title text-title-lg text-light-on-surface">
                    Scan Smarter: Argox Hardware Teaser
                  </h3>
                  <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                    Our second 15-second motion teaser spotlighting EXMAG's
                    Argox AS-9400BT scanner and industrial label printer lineup
                    under the Scan Smarter campaign.
                  </p>
                </div>
              </article>
            </div>

            <article className="lg:col-span-5 bg-light-surface-container-low border border-light-outline-variant rounded-md overflow-hidden flex flex-col shadow-md hover:shadow-lg transition-shadow duration-state-change">
              <div className="aspect-[3/4] w-full bg-light-surface border-b border-light-outline-variant overflow-hidden flex items-center justify-center p-gutter-sm">
                <img
                  src="/img/colouring-contest.webp"
                  alt="EXMAG and MEDIA SLAYERS Colouring Contest poster featuring barcode zebra mascot and TNG eWallet RM10 prize"
                  className="w-full h-full object-contain"
                  loading="lazy"
                />
              </div>
              <div className="p-gutter-lg flex flex-col gap-gutter-sm">
                <span className="font-label text-label-sm text-light-primary uppercase tracking-wider">
                  Community Contest
                </span>
                <h3 className="font-title text-title-lg text-light-on-surface">
                  Colouring Contest: Colour • Submit • Win!
                </h3>
                <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                  Participants colour our MEDIA SLAYERS zebra mascot and submit
                  their artwork for a chance to win TNG eWallet RM10 reload
                  credit.
                </p>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section
        id="convex-usm"
        className="bg-obsidian text-on-obsidian border-b border-dark-outline-variant"
      >
        <div className="max-w-[1280px] mx-auto px-page-margin py-section-sm lg:py-section-lg flex flex-col gap-gutter-xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-end">
            <div className="lg:col-span-8 flex flex-col gap-gutter-sm">
              <span className="font-label text-label-sm text-light-inverse-primary uppercase tracking-wider">
                On-Ground Activation • ConvEx USM
              </span>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-obsidian text-balance">
                Face-to-Face at ConvEx USM: Sharing EXMAG &amp; Interactive
                Mini-Games
              </h2>
              <p className="font-body italic text-body-lg text-on-obsidian-muted max-w-prose text-pretty">
                Taking the campaign beyond screens—our team hit the ground at
                ConvEx USM for face-to-face outreach, introducing visitors to
                EXMAG's smart scanning solutions through live sharing sessions,
                QR challenges, and fun interactive mini-games.
              </p>
            </div>
            <div className="lg:col-span-4 flex flex-wrap lg:justify-end gap-gutter-sm">
              <span className="px-3 py-1.5 rounded-full bg-obsidian-surface border border-dark-outline-variant font-label text-label-sm text-on-obsidian uppercase tracking-wider">
                F2F Outreach
              </span>
              <span className="px-3 py-1.5 rounded-full bg-obsidian-surface border border-dark-outline-variant font-label text-label-sm text-on-obsidian uppercase tracking-wider">
                EXMAG Sharing
              </span>
              <span className="px-3 py-1.5 rounded-full bg-obsidian-surface border border-dark-outline-variant font-label text-label-sm text-light-inverse-primary uppercase tracking-wider">
                Mini-Games
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
            <article className="lg:col-span-8 bg-obsidian-surface border border-dark-outline-variant rounded-md overflow-hidden flex flex-col shadow-xl shadow-black/40">
              <div className="aspect-video w-full bg-obsidian overflow-hidden">
                <ReelVideo
                  name="convex-recap"
                  label="ConvEx USM Ground Recap &amp; Mini-Games"
                />
              </div>
              <div className="p-gutter-lg border-t border-dark-outline-variant flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-sm">
                <div className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-sm text-light-inverse-primary uppercase tracking-wider">
                    Event Highlights • 0:25
                  </span>
                  <h3 className="font-title text-title-lg text-on-obsidian">
                    ConvEx USM Ground Recap &amp; Mini-Games
                  </h3>
                </div>
                <span className="font-body text-body-md text-on-obsidian-muted">
                  Live booth interactions &amp; QR challenges
                </span>
              </div>
            </article>

            <article className="lg:col-span-4 bg-obsidian-surface border border-dark-outline-variant rounded-md overflow-hidden flex flex-col max-w-[340px] w-full mx-auto shadow-xl shadow-black/40">
              <div className="aspect-[9/16] w-full bg-obsidian overflow-hidden">
                <ReelVideo
                  name="convex-reel"
                  label="F2F Outreach &amp; EXMAG Sharing"
                />
              </div>
              <div className="p-gutter-md border-t border-dark-outline-variant flex flex-col gap-gutter-xs">
                <span className="font-label text-label-sm text-light-inverse-primary uppercase tracking-wider">
                  Reel Recap • 0:27
                </span>
                <h3 className="font-title text-title-md text-on-obsidian">
                  F2F Outreach &amp; EXMAG Sharing
                </h3>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className="bg-light-surface text-light-on-surface">
        <div className="max-w-[1280px] mx-auto px-page-margin py-section-sm lg:py-section-lg flex flex-col md:flex-row items-start md:items-center justify-between gap-gutter-xl">
          <div className="flex flex-col gap-gutter-sm max-w-prose">
            <span className="font-label text-label-sm text-light-primary uppercase tracking-wider">
              1,000+ Combined Followers • 3 Platforms
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface uppercase">
              Want to Collaborate on Digital Campaigns?
            </h2>
            <p className="font-body italic text-body-md text-light-on-surface-variant text-pretty">
              Connect with MEDIA SLAYER for creative storytelling, social media
              campaigns, or EXMAG AIDC product enquiries.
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
            <a
              href={EXMAG_CONTACT_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-gutter-sm bg-light-primary text-light-on-primary px-gutter-lg py-3.5 rounded-sm font-label text-label-lg uppercase tracking-wider transition-colors duration-state-change ease-state-change hover:bg-brand-red focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
            >
              <span>Get In Touch</span>
            </a>
          </div>
        </div>
      </section>
    </>
  )
}
