import { createFileRoute } from '@tanstack/react-router'
import { Icon } from '@/components/site/icon'
import { EXMAG_CONTACT_URL } from '@/content/site'

export const Route = createFileRoute('/merchandise')({
  head: () => ({ meta: [{ title: 'Merchandise — MEDIA SLAYER × EXMAG' }] }),
  component: MerchandisePage,
})

function MerchandisePage() {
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
            Official Brand{' '}
            <span className="text-light-inverse-primary">Merchandise</span>
          </h1>

          <p className="font-body italic text-body-lg text-on-obsidian-muted max-w-prose text-pretty">
            Custom MEDIA SLAYERS × EXMAG merchandise—from our signature
            black-and-red performance tee to mascot sticker sheets, button
            badges, and acrylic keychains.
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
        <div className="max-w-[1280px] mx-auto px-page-margin py-section-sm lg:py-section-lg flex flex-col gap-gutter-xl">
          <div className="flex flex-col gap-gutter-xs max-w-prose">
            <span className="font-label text-label-sm text-light-primary uppercase tracking-wider">
              Official Collection • 4 Items
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface uppercase">
              Featured Merchandise
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-lg items-stretch">
            <article className="h-full flex flex-col justify-between bg-light-surface-container-low border border-light-outline-variant rounded-md overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-state-change">
              <div>
                <div className="aspect-square bg-light-surface border-b border-light-outline-variant overflow-hidden flex items-center justify-center p-gutter-sm">
                  <img
                    src="/img/merch-tshirt.webp"
                    alt="MEDIA SLAYERS black and red performance t-shirt front and back design"
                    className="w-full h-full object-contain"
                    loading="lazy"
                  />
                </div>
                <div className="p-gutter-lg flex flex-col gap-gutter-sm">
                  <span className="font-label text-label-sm text-light-primary uppercase tracking-wider">
                    Apparel
                  </span>
                  <h3 className="font-title text-title-lg text-light-on-surface">
                    T-Shirt
                  </h3>
                  <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                    Black and crimson team jersey featuring the MEDIA SLAYERS
                    chest crest and barcode zebra scanner artwork on the back.
                  </p>
                </div>
              </div>
              <footer className="px-gutter-lg py-gutter-md border-t border-light-outline-variant flex items-center justify-between bg-light-surface">
                <span className="font-label text-label-sm text-light-on-surface-variant uppercase">
                  S – XXL
                </span>
                <a
                  href="#merch-enquiry"
                  className="font-label text-label-lg text-light-primary hover:text-brand-red uppercase transition-colors duration-state-change"
                >
                  Enquire
                </a>
              </footer>
            </article>

            <article className="h-full flex flex-col justify-between bg-light-surface-container-low border border-light-outline-variant rounded-md overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-state-change">
              <div>
                <div className="aspect-square bg-light-surface-container border-b border-light-outline-variant overflow-hidden flex items-center justify-center">
                  <img
                    src="/img/merch-stickers.webp"
                    alt="MEDIA SLAYERS die-cut mascot sticker sheet"
                    className="w-full h-full object-contain"
                    loading="lazy"
                  />
                </div>
                <div className="p-gutter-lg flex flex-col gap-gutter-sm">
                  <span className="font-label text-label-sm text-light-primary uppercase tracking-wider">
                    Collectible
                  </span>
                  <h3 className="font-title text-title-lg text-light-on-surface">
                    Sticker Sheet
                  </h3>
                  <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                    Die-cut vinyl sticker sheet featuring six expressive MEDIA
                    SLAYERS barcode-zebra mascot poses and the MS emblem.
                  </p>
                </div>
              </div>
              <footer className="px-gutter-lg py-gutter-md border-t border-light-outline-variant flex items-center justify-between bg-light-surface">
                <span className="font-label text-label-sm text-light-on-surface-variant uppercase">
                  7 Stickers
                </span>
                <a
                  href="#merch-enquiry"
                  className="font-label text-label-lg text-light-primary hover:text-brand-red uppercase transition-colors duration-state-change"
                >
                  Enquire
                </a>
              </footer>
            </article>

            <article className="h-full flex flex-col justify-between bg-light-surface-container-low border border-light-outline-variant rounded-md overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-state-change">
              <div>
                <div className="aspect-square bg-light-surface border-b border-light-outline-variant overflow-hidden flex items-center justify-center">
                  <img
                    src="/img/merch-badge.webp"
                    alt="MEDIA SLAYERS WOW zebra mascot round button badge"
                    className="w-full h-full object-contain"
                    loading="lazy"
                  />
                </div>
                <div className="p-gutter-lg flex flex-col gap-gutter-sm">
                  <span className="font-label text-label-sm text-light-primary uppercase tracking-wider">
                    Accessory
                  </span>
                  <h3 className="font-title text-title-lg text-light-on-surface">
                    Button Badge
                  </h3>
                  <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                    Round matte-finish pin badge showcasing the &#34;WOW&#34;
                    barcode-zebra mascot illustration for lanyards, totes, and
                    jackets.
                  </p>
                </div>
              </div>
              <footer className="px-gutter-lg py-gutter-md border-t border-light-outline-variant flex items-center justify-between bg-light-surface">
                <span className="font-label text-label-sm text-light-on-surface-variant uppercase">
                  Pin Badge
                </span>
                <a
                  href="#merch-enquiry"
                  className="font-label text-label-lg text-light-primary hover:text-brand-red uppercase transition-colors duration-state-change"
                >
                  Enquire
                </a>
              </footer>
            </article>

            <article className="h-full flex flex-col justify-between bg-light-surface-container-low border border-light-outline-variant rounded-md overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-state-change">
              <div>
                <div className="aspect-square bg-light-surface-container border-b border-light-outline-variant overflow-hidden flex items-center justify-center">
                  <img
                    src="/img/merch-keychain.webp"
                    alt="MEDIA SLAYERS double-sided acrylic mascot keychain front and back"
                    className="w-full h-full object-cover object-center"
                    loading="lazy"
                  />
                </div>
                <div className="p-gutter-lg flex flex-col gap-gutter-sm">
                  <span className="font-label text-label-sm text-light-primary uppercase tracking-wider">
                    Accessory
                  </span>
                  <h3 className="font-title text-title-lg text-light-on-surface">
                    Acrylic Keychain
                  </h3>
                  <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                    Double-sided clear acrylic charm with a silver lobster clasp
                    featuring the chibi barcode-zebra mascot on front and back.
                  </p>
                </div>
              </div>
              <footer className="px-gutter-lg py-gutter-md border-t border-light-outline-variant flex items-center justify-between bg-light-surface">
                <span className="font-label text-label-sm text-light-on-surface-variant uppercase">
                  Double-Sided
                </span>
                <a
                  href="#merch-enquiry"
                  className="font-label text-label-lg text-light-primary hover:text-brand-red uppercase transition-colors duration-state-change"
                >
                  Enquire
                </a>
              </footer>
            </article>
          </div>
        </div>
      </section>

      <section
        id="merch-enquiry"
        className="bg-light-surface-container-low text-light-on-surface"
      >
        <div className="max-w-[1280px] mx-auto px-page-margin py-section-sm lg:py-section-lg flex flex-col md:flex-row items-start md:items-center justify-between gap-gutter-xl">
          <div className="flex flex-col gap-gutter-sm max-w-prose">
            <span className="font-label text-label-sm text-light-primary uppercase tracking-wider">
              Custom &amp; Bulk Orders
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface uppercase">
              Request EXMAG Campaign Merchandise
            </h2>
            <p className="font-body italic text-body-md text-light-on-surface-variant text-pretty">
              Planning a corporate event, warehouse rollout, or partner
              activation? Reach out to our team to request branded merchandise
              availability.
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
