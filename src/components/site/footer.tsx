export function SiteFooter() {
  return (
    <footer className="bg-obsidian text-on-obsidian border-t border-dark-outline-variant">
      <div className="max-w-[1280px] mx-auto px-page-margin py-gutter-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-gutter-lg">
        <div className="flex flex-col gap-gutter-xs">
          <span className="font-headline text-title-md text-on-obsidian uppercase">
            MEDIA SLAYER × EXMAG
          </span>
          <span className="font-body text-body-md text-on-obsidian-muted">
            Digital Communication Team, Universiti Sains Malaysia (USM) •
            Exclusive Magnitude (M) Sdn Bhd
          </span>
        </div>
        <div className="flex flex-wrap items-center gap-gutter-lg">
          <span className="font-label text-label-sm text-light-inverse-primary uppercase tracking-wider">
            SCAN SMARTER. WORK BETTER.
          </span>
          <span className="font-label text-label-sm text-on-obsidian-muted uppercase tracking-wider">
            Penang &amp; Kuala Lumpur
          </span>
        </div>
      </div>
    </footer>
  )
}
