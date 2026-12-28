import { Link, createFileRoute } from '@tanstack/react-router'
import { Icon } from '@/components/site/icon'
import { EXMAG_CONTACT_URL } from '@/content/site'

export const Route = createFileRoute('/contact')({
  head: () => ({ meta: [{ title: 'Contact — MEDIA SLAYER × EXMAG' }] }),
  component: ContactPage,
})

function ContactPage() {
  return (
    <>
      <section className="bg-linear-to-br/srgb from-obsidian via-obsidian-surface to-light-on-primary-container text-on-obsidian border-b-4 border-brand-red">
        <div className="max-w-[1280px] mx-auto px-page-margin py-section-sm lg:py-section-lg flex flex-col gap-gutter-md">
          <div className="flex flex-wrap items-center gap-gutter-sm">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-obsidian-surface border border-brand-red text-on-obsidian font-label text-label-sm uppercase tracking-wider">
              <span
                className="w-2 h-2 rounded-full bg-brand-red"
                aria-hidden="true"
              ></span>
              <span>Connect With EXMAG</span>
            </span>
            <span className="font-label text-label-sm text-on-obsidian-muted uppercase tracking-wider">
              MEDIA SLAYER × EXMAG
            </span>
          </div>

          <h1 className="font-display text-display-xl-mobile md:text-display-xl text-on-obsidian uppercase max-w-4xl">
            CONTACT &amp; SOCIAL CHANNELS
          </h1>

          <p className="font-body italic text-body-lg text-on-obsidian-muted max-w-prose text-pretty">
            Looking for smarter ways to manage information and support your
            business operations? Reach out directly through EXMAG's official
            enquiries link or scan to follow our social media channels.
          </p>
        </div>
      </section>

      <section className="bg-light-surface text-light-on-surface border-b border-light-outline-variant">
        <div className="max-w-[1280px] mx-auto px-page-margin py-section-sm lg:py-section-lg grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-stretch">
          <div className="lg:col-span-6 bg-light-surface-container-low border-2 border-obsidian border-t-4 border-t-brand-red rounded-md p-gutter-xl flex flex-col justify-between gap-gutter-lg shadow-lg hover:shadow-xl transition-shadow duration-state-change">
            <div className="flex flex-col gap-gutter-md">
              <div className="flex items-center justify-between gap-gutter-md">
                <span className="font-label text-label-sm text-light-primary uppercase tracking-wider">
                  Official Enquiries
                </span>
                <Icon
                  name="support_agent"
                  className="text-light-primary text-title-lg"
                />
              </div>

              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface uppercase">
                Ready to work smarter? Let's talk.
              </h2>

              <p className="font-body italic text-body-md text-light-on-surface-variant text-pretty">
                Connect with Exclusive Magnitude (M) Sdn Bhd for barcode
                scanning, RFID, AIDC hardware consultations, or business
                enquiries.
              </p>

              <div className="bg-light-surface border border-light-outline-variant rounded-sm p-gutter-md flex flex-col gap-gutter-xs">
                <span className="font-label text-label-sm text-light-on-surface uppercase tracking-wider">
                  Enquiries Link:
                </span>
                <a
                  href={EXMAG_CONTACT_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-body text-body-md font-medium text-light-primary underline underline-offset-4 hover:text-brand-red transition-colors break-all"
                >
                  <span>
                    https://ex-mag.com/contact/?utm_source=fyp&amp;utm_medium=referral&amp;utm_campaign=group_mediaslayer
                  </span>
                  <Icon name="open_in_new" className="text-title-sm shrink-0" />
                </a>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-sm">
              <a
                href={EXMAG_CONTACT_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-gutter-sm bg-light-primary text-light-on-primary px-gutter-lg py-3.5 rounded-sm font-label text-label-lg uppercase tracking-wider transition-colors duration-state-change ease-state-change hover:bg-brand-red focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
              >
                <span>Contact EXMAG</span>
              </a>

              <Link
                to="/portfolio"
                className="inline-flex items-center justify-center gap-gutter-sm bg-obsidian-surface text-on-obsidian border border-obsidian-surface px-gutter-lg py-3.5 rounded-sm font-label text-label-lg uppercase tracking-wider transition-colors duration-state-change ease-state-change hover:bg-obsidian focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-obsidian"
              >
                <span>Explore Portfolio</span>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6 bg-light-surface border-2 border-obsidian border-t-4 border-t-brand-red rounded-md p-gutter-xl flex flex-col justify-between gap-gutter-lg shadow-lg hover:shadow-xl transition-shadow duration-state-change">
            <div className="flex flex-col gap-gutter-sm">
              <div className="flex items-center justify-between gap-gutter-md">
                <span className="font-label text-label-sm text-light-primary uppercase tracking-wider">
                  Social Media QR Codes
                </span>
                <Icon
                  name="qr_code_2"
                  className="text-light-primary text-title-lg"
                />
              </div>

              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface uppercase">
                Scan to Follow Our Social Media
              </h2>

              <p className="font-body italic text-body-md text-light-on-surface-variant text-pretty">
                Stay updated with EXMAG's latest AIDC insights, product
                showcases, and campaign updates on LinkedIn, Facebook, and
                Threads (@exmagmalaysia).
              </p>
            </div>

            <figure className="rounded-md overflow-hidden border border-light-outline-variant bg-light-surface-container-low p-gutter-md flex items-center justify-center">
              <img
                src="/img/social-qr.webp"
                alt="Official EXMAG social media QR codes for LinkedIn, Facebook, and Threads (@exmagmalaysia)"
                className="w-full h-auto object-contain"
                loading="lazy"
              />
            </figure>
          </div>
        </div>
      </section>

      <section className="bg-light-surface-container-low text-light-on-surface">
        <div className="max-w-[1280px] mx-auto px-page-margin py-section-sm lg:py-section-lg flex flex-col gap-gutter-lg">
          <div className="flex flex-col gap-gutter-xs max-w-2xl">
            <span className="font-label text-label-sm text-light-primary uppercase tracking-wider">
              Where To Find Us
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface uppercase">
              Three Active Channels
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg">
            <div className="bg-light-surface border border-light-outline-variant border-t-4 border-t-brand-red rounded-md p-gutter-lg flex flex-col gap-gutter-sm shadow-md hover:shadow-lg transition-shadow duration-state-change">
              <span className="font-label text-label-sm text-light-primary uppercase tracking-wider">
                LinkedIn
              </span>
              <h3 className="font-title text-title-lg text-light-on-surface">
                B2B Corporate Positioning
              </h3>
              <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                Professional business content, company awareness posts, and AIDC
                industry insights for operations and technology decision-makers.
              </p>
            </div>

            <div className="bg-light-surface border border-light-outline-variant border-t-4 border-t-brand-red rounded-md p-gutter-lg flex flex-col gap-gutter-sm shadow-md hover:shadow-lg transition-shadow duration-state-change">
              <span className="font-label text-label-sm text-light-primary uppercase tracking-wider">
                Facebook
              </span>
              <h3 className="font-title text-title-lg text-light-on-surface">
                Educational Carousels
              </h3>
              <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                Informative graphics, promotional posts, and educational
                carousels simplifying AIDC technology for business owners and
                teams.
              </p>
            </div>

            <div className="bg-light-surface border border-light-outline-variant border-t-4 border-t-brand-red rounded-md p-gutter-lg flex flex-col gap-gutter-sm shadow-md hover:shadow-lg transition-shadow duration-state-change">
              <span className="font-label text-label-sm text-light-primary uppercase tracking-wider">
                Threads • @exmagmalaysia
              </span>
              <h3 className="font-title text-title-lg text-light-on-surface">
                Conversational Brand Engagement
              </h3>
              <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                Short-form brand stories, campaign teasers, and community
                engagement that helped EXMAG pass 1,000+ combined followers
                across all three platforms.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
