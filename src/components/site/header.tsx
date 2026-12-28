import { useState } from 'react'
import { Link } from '@tanstack/react-router'
import { Icon } from '@/components/site/icon'
import { EXMAG_CONTACT_URL, nav } from '@/content/site'

export function SiteHeader() {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 bg-obsidian border-b border-dark-outline-variant">
      <div className="max-w-[1280px] mx-auto px-page-margin h-20 flex items-center justify-between gap-gutter-lg">
        <Link
          to="/"
          aria-label="MEDIA SLAYER × EXMAG home"
          onClick={() => setOpen(false)}
          className="flex items-center gap-gutter-md shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-red"
        >
          <img
            src="/img/logo-media-slayers.webp"
            alt="MEDIA SLAYERS"
            width={360}
            height={240}
            className="h-10 w-auto object-contain rounded-sm"
          />
          <span
            aria-hidden="true"
            className="font-label text-label-sm text-on-obsidian-muted"
          >
            ×
          </span>
          <span className="inline-flex items-center bg-light-surface px-2 py-1 rounded-sm">
            <img
              src="/img/logo-exmag.webp"
              alt="EXMAG"
              width={480}
              height={139}
              className="h-7 w-auto object-contain"
            />
          </span>
        </Link>

        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-gutter-lg"
        >
          {nav.map((n) => (
            <Link
              key={n.to}
              to={n.to}
              activeOptions={{ exact: n.to === '/' }}
              className="font-label text-label-lg"
              activeProps={{
                className: 'text-on-obsidian border-b-2 border-brand-red pb-1',
              }}
              inactiveProps={{
                className:
                  'text-on-obsidian-muted hover:text-on-obsidian transition-colors duration-state-change',
              }}
            >
              {n.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-gutter-sm shrink-0">
          <a
            href={EXMAG_CONTACT_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center justify-center gap-gutter-sm bg-light-primary text-light-on-primary px-gutter-md py-2.5 rounded-sm font-label text-label-lg uppercase tracking-wider transition-colors duration-state-change ease-state-change hover:bg-brand-red focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-red"
          >
            Get In Touch
          </a>
          <button
            type="button"
            aria-label="Toggle navigation menu"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-sm border border-dark-outline-variant text-on-obsidian hover:border-brand-red"
          >
            <Icon name="menu" className="text-title-lg" />
          </button>
        </div>
      </div>

      <div
        id="mobile-menu"
        hidden={!open}
        className="lg:hidden bg-obsidian-surface border-t border-dark-outline-variant px-page-margin py-gutter-md"
      >
        <nav
          className="flex flex-col gap-gutter-sm"
          aria-label="Mobile Navigation"
        >
          {nav.map((n) => (
            <Link
              key={n.to}
              to={n.to}
              activeOptions={{ exact: n.to === '/' }}
              onClick={() => setOpen(false)}
              className="font-label text-label-lg py-2 border-b border-dark-outline-variant"
              activeProps={{ className: 'text-on-obsidian' }}
              inactiveProps={{ className: 'text-on-obsidian-muted' }}
            >
              {n.label}
            </Link>
          ))}
          <a
            href={EXMAG_CONTACT_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="font-label text-label-lg text-light-inverse-primary py-2"
          >
            Get In Touch
          </a>
        </nav>
      </div>
    </header>
  )
}
