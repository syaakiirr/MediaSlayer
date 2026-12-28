import { Link, createFileRoute } from '@tanstack/react-router'
import { Icon } from '@/components/site/icon'
import { EXMAG_CONTACT_URL } from '@/content/site'

export const Route = createFileRoute('/')({
  head: () => ({
    meta: [{ title: 'MEDIA SLAYER × EXMAG — Scan Smarter. Work Better.' }],
  }),
  component: HomePage,
})

function HomePage() {
  return (
    <>
      <section className="bg-obsidian text-on-obsidian border-b border-dark-outline-variant">
        <div className="max-w-[1280px] mx-auto px-page-margin py-section-sm lg:py-section-lg grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-6 flex flex-col gap-gutter-lg">
            <div className="flex flex-wrap items-center gap-gutter-sm">
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-obsidian-surface border border-dark-outline-variant text-on-obsidian font-label text-label-sm uppercase tracking-wider">
                <span
                  className="w-2 h-2 rounded-full bg-brand-red"
                  aria-hidden="true"
                ></span>
                <span>MEDIA SLAYER × EXMAG</span>
              </span>
              <span className="font-label text-label-sm text-on-obsidian-muted uppercase tracking-wider">
                USM × Exclusive Magnitude (M) Sdn Bhd
              </span>
            </div>

            <div className="flex flex-col gap-gutter-md">
              <h1 className="font-display text-display-xl-mobile md:text-display-xl text-on-obsidian text-balance uppercase">
                SCAN SMARTER.
                <br />
                <span className="text-light-inverse-primary">WORK BETTER.</span>
              </h1>

              <p className="font-body italic text-body-lg text-on-obsidian-muted max-w-prose text-pretty">
                Smarter identification. Better business workflows. Discover
                technology solutions with EXMAG.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-xs">
              <Link
                to="/portfolio"
                className="inline-flex items-center justify-center gap-gutter-sm bg-light-primary text-light-on-primary px-gutter-lg py-3.5 rounded-sm font-label text-label-lg uppercase tracking-wider transition-colors duration-state-change ease-state-change hover:bg-brand-red focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-red"
              >
                <Icon name="play_circle" className="text-title-md" />
                <span>Explore Portfolio</span>
              </Link>

              <a
                href={EXMAG_CONTACT_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-gutter-sm bg-obsidian-surface text-on-obsidian border border-dark-outline-variant px-gutter-lg py-3.5 rounded-sm font-label text-label-lg uppercase tracking-wider transition-colors duration-state-change ease-state-change hover:border-on-obsidian focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-on-obsidian"
              >
                <span>Get In Touch</span>
              </a>
            </div>

            <div className="pt-gutter-md border-t border-dark-outline-variant flex items-center gap-gutter-sm">
              <span
                className="w-8 h-0.5 bg-brand-red inline-block"
                aria-hidden="true"
              ></span>
              <p className="font-label text-label-sm text-on-obsidian uppercase tracking-wider">
                SEE THE LINE, REMEMBER EXMAG EVERY TIME.
              </p>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative rounded-md overflow-hidden border border-dark-outline-variant bg-obsidian-surface shadow-2xl shadow-brand-red/15">
              <img
                src="/img/argox-showcase.webp"
                alt="EXMAG Argox Smart Scanning Showcase featuring barcode scanners, QR/RFID capture, and industrial label printer"
                className="w-full aspect-[3/2] object-cover"
              />
              <div className="p-gutter-lg border-t border-dark-outline-variant flex flex-wrap items-center justify-between gap-gutter-md bg-obsidian-surface">
                <div className="flex items-center gap-gutter-sm">
                  <Icon
                    name="barcode_scanner"
                    className="text-light-inverse-primary text-title-lg"
                  />
                  <span className="font-label text-label-sm text-on-obsidian uppercase tracking-wider">
                    AIDC Hardware &amp; Data Capture
                  </span>
                </div>
                <span className="font-label text-label-sm text-on-obsidian-muted uppercase tracking-wider tabular-nums">
                  Est. 1994 • Penang &amp; KL
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        id="exmag"
        className="bg-light-surface text-light-on-surface border-b border-light-outline-variant"
      >
        <div className="max-w-[1280px] mx-auto px-page-margin py-section-sm lg:py-section-lg grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
          <div className="lg:col-span-5 flex flex-col gap-gutter-md">
            <span className="font-label text-label-sm text-light-primary uppercase tracking-wider">
              Exclusive Magnitude (M) Sdn Bhd
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface text-balance">
              Automatic Identification and Data Capture for modern business
              operations.
            </h2>
          </div>

          <div className="lg:col-span-7 flex flex-col gap-gutter-lg">
            <p className="font-body italic text-body-lg text-light-on-surface-variant text-pretty max-w-prose">
              Every business relies on information. Capturing that information
              efficiently can make a difference in daily operations. EXMAG
              provides Automatic Identification and Data Capture (AIDC)
              solutions to support businesses with smarter identification and
              data capture technologies.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-gutter-md pt-gutter-md border-t border-light-outline-variant">
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-headline text-headline-md text-light-on-surface tabular-nums">
                  1994
                </span>
                <span className="font-body text-body-md text-light-on-surface-variant">
                  Established Malaysian B2B technology provider
                </span>
              </div>
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-headline text-headline-md text-light-on-surface">
                  Penang &amp; KL
                </span>
                <span className="font-body text-body-md text-light-on-surface-variant">
                  Business presence serving operations nationwide
                </span>
              </div>
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-headline text-headline-md text-light-primary">
                  4 Pillars
                </span>
                <span className="font-body text-body-md text-light-on-surface-variant">
                  Barcode, RFID, Mobile Computing &amp; Wireless
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        id="campaigns"
        className="bg-obsidian text-on-obsidian border-b border-dark-outline-variant"
      >
        <div className="max-w-[1280px] mx-auto px-page-margin py-section-sm lg:py-section-lg flex flex-col gap-gutter-xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
            <div className="lg:col-span-6 flex flex-col gap-gutter-md">
              <span className="font-label text-label-sm text-light-inverse-primary uppercase tracking-wider">
                MEDIA SLAYER • Universiti Sains Malaysia
              </span>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-obsidian text-balance">
                Strategic digital communication built to translate B2B
                technology into clear brand stories.
              </h2>
              <p className="font-body italic text-body-md text-on-obsidian-muted max-w-prose text-pretty">
                MEDIA SLAYER is a seven-member Digital Communication team from
                Universiti Sains Malaysia partnering with EXMAG across research,
                content strategy, social media execution, KOL collaboration, and
                performance analytics.
              </p>

              <div className="grid grid-cols-2 gap-gutter-md pt-gutter-md border-t border-dark-outline-variant">
                <div className="flex flex-col gap-gutter-xs">
                  <span className="font-display text-display-lg-mobile md:text-display-lg text-light-inverse-primary tabular-nums">
                    1,000+
                  </span>
                  <span className="font-label text-label-sm text-on-obsidian uppercase tracking-wider">
                    Threads Followers Milestone
                  </span>
                </div>
                <div className="flex flex-col gap-gutter-xs">
                  <span className="font-display text-display-lg-mobile md:text-display-lg text-on-obsidian tabular-nums">
                    3 + 2
                  </span>
                  <span className="font-label text-label-sm text-on-obsidian-muted uppercase tracking-wider">
                    Platforms &amp; KOL Collaborations
                  </span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <figure className="rounded-md overflow-hidden border-2 border-brand-red bg-light-surface shadow-xl shadow-brand-red/20">
                <div className="p-gutter-md bg-light-surface flex items-center justify-center">
                  <img
                    src="/img/social-qr.webp"
                    alt="Official EXMAG social media QR codes for LinkedIn, Facebook, and Threads (@exmagmalaysia)"
                    className="w-full h-auto object-contain"
                    loading="lazy"
                  />
                </div>
                <figcaption className="px-gutter-lg py-gutter-sm bg-obsidian-surface border-t border-dark-outline-variant flex items-center justify-between gap-gutter-md">
                  <span className="font-label text-label-sm text-on-obsidian uppercase tracking-wider">
                    Scan to Follow Our Social Media
                  </span>
                  <span className="font-label text-label-sm text-light-inverse-primary uppercase tracking-wider">
                    @exmagmalaysia
                  </span>
                </figcaption>
              </figure>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
            <Link
              to="/contact"
              className="group h-full flex flex-col justify-between bg-obsidian-surface text-on-obsidian border border-dark-outline-variant rounded-md p-gutter-lg shadow-lg transition-all duration-state-change ease-state-change hover:-translate-y-0.5 hover:border-brand-red hover:shadow-xl hover:shadow-brand-red/15 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-red"
            >
              <header className="mb-gutter-md flex items-start justify-between gap-gutter-md">
                <div className="flex flex-col gap-gutter-xs">
                  <p className="font-label text-label-sm text-light-inverse-primary uppercase">
                    Threads • Engage &amp; Connect
                  </p>
                  <h3 className="font-title text-title-lg text-on-obsidian">
                    Conversational Brand Engagement
                  </h3>
                </div>
                <Icon
                  name="arrow_forward"
                  className="text-light-inverse-primary transition-transform duration-state-change group-hover:translate-x-0.5"
                />
              </header>
              <div>
                <p className="font-body text-body-md text-on-obsidian-muted text-pretty">
                  Industry discussions, audience questions, and conversational
                  posts that grew EXMAG's Threads presence past 1,000+
                  followers.
                </p>
              </div>
            </Link>

            <Link
              to="/contact"
              className="group h-full flex flex-col justify-between bg-obsidian-surface text-on-obsidian border border-dark-outline-variant rounded-md p-gutter-lg shadow-lg transition-all duration-state-change ease-state-change hover:-translate-y-0.5 hover:border-brand-red hover:shadow-xl hover:shadow-brand-red/15 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-red"
            >
              <header className="mb-gutter-md flex items-start justify-between gap-gutter-md">
                <div className="flex flex-col gap-gutter-xs">
                  <p className="font-label text-label-sm text-light-inverse-primary uppercase">
                    LinkedIn • Inform &amp; Credibility
                  </p>
                  <h3 className="font-title text-title-lg text-on-obsidian">
                    B2B Corporate Positioning
                  </h3>
                </div>
                <Icon
                  name="arrow_forward"
                  className="text-light-inverse-primary transition-transform duration-state-change group-hover:translate-x-0.5"
                />
              </header>
              <div>
                <p className="font-body text-body-md text-on-obsidian-muted text-pretty">
                  Professional business content, company awareness posts, and
                  industry-related information tailored for operations and
                  technology decision-makers.
                </p>
              </div>
            </Link>

            <Link
              to="/contact"
              className="group h-full flex flex-col justify-between bg-obsidian-surface text-on-obsidian border border-dark-outline-variant rounded-md p-gutter-lg shadow-lg transition-all duration-state-change ease-state-change hover:-translate-y-0.5 hover:border-brand-red hover:shadow-xl hover:shadow-brand-red/15 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-red"
            >
              <header className="mb-gutter-md flex items-start justify-between gap-gutter-md">
                <div className="flex flex-col gap-gutter-xs">
                  <p className="font-label text-label-sm text-light-inverse-primary uppercase">
                    Facebook • Educate &amp; Promote
                  </p>
                  <h3 className="font-title text-title-lg text-on-obsidian">
                    Educational Carousels &amp; Visuals
                  </h3>
                </div>
                <Icon
                  name="arrow_forward"
                  className="text-light-inverse-primary transition-transform duration-state-change group-hover:translate-x-0.5"
                />
              </header>
              <div>
                <p className="font-body text-body-md text-on-obsidian-muted text-pretty">
                  Informative graphics, promotional posts, and educational
                  carousels simplifying AIDC technology for business owners and
                  warehouse teams.
                </p>
              </div>
            </Link>
          </div>
        </div>
      </section>

      <section id="contact" className="bg-light-surface text-light-on-surface">
        <div className="max-w-[1280px] mx-auto px-page-margin py-section-sm lg:py-section-lg flex flex-col md:flex-row items-start md:items-center justify-between gap-gutter-xl">
          <div className="flex flex-col gap-gutter-sm max-w-prose">
            <span className="font-label text-label-sm text-light-primary uppercase tracking-wider">
              SEE THE LINE, REMEMBER EXMAG EVERY TIME.
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface uppercase">
              Ready to work smarter? Let's talk.
            </h2>
            <p className="font-body italic text-body-md text-light-on-surface-variant text-pretty">
              Looking for smarter ways to manage information and support your
              business operations? Discover how EXMAG's AIDC solutions can fit
              your workflow.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-gutter-md">
            <a
              href="#exmag"
              className="inline-flex items-center justify-center gap-gutter-sm bg-light-primary text-light-on-primary px-gutter-lg py-3.5 rounded-sm font-label text-label-lg uppercase tracking-wider transition-colors duration-state-change ease-state-change hover:bg-brand-red focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
            >
              <span>Discover EXMAG</span>
            </a>

            <Link
              to="/contact"
              className="inline-flex items-center justify-center gap-gutter-sm bg-obsidian-surface text-on-obsidian border border-obsidian-surface px-gutter-lg py-3.5 rounded-sm font-label text-label-lg uppercase tracking-wider transition-colors duration-state-change ease-state-change hover:bg-obsidian focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-obsidian"
            >
              <span>Contact EXMAG</span>
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
