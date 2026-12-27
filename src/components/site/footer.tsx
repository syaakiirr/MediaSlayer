import { Link } from '@tanstack/react-router'
import { ArrowUpRight } from 'lucide-react'
import { brand, contact, nav } from '@/content/site'
import { Marquee } from './marquee'

export function SiteFooter() {
  return (
    <footer className="dark relative overflow-hidden bg-ink text-paper">
      <Marquee
        items={['Strategy', 'Creativity', 'Purpose', 'Create', 'Connect', 'Impact']}
        className="border-y border-white/10 py-5 font-display text-2xl font-black uppercase sm:text-3xl"
        speed={40}
      />
      <div className="mx-auto max-w-content px-5 pt-20 pb-10 sm:px-8">
        <div className="grid gap-14 md:grid-cols-12">
          <div className="md:col-span-6">
            <p className="font-mono text-[11px] tracking-[0.25em] text-slay uppercase">
              Got a brief?
            </p>
            <Link
              to="/contact"
              className="group mt-4 inline-flex items-end gap-3 font-display text-[clamp(2.25rem,6vw,4.75rem)] leading-[0.9] font-black uppercase"
            >
              <span>
                Let&rsquo;s talk
                <span className="text-slay">.</span>
              </span>
              <ArrowUpRight className="mb-2 size-10 text-slay transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 sm:size-14" />
            </Link>
            <p className="mt-6 max-w-md font-serif text-xl leading-snug text-paper/70 italic">
              {brand.tagline}
            </p>
          </div>

          <nav aria-label="Footer" className="md:col-span-3">
            <p className="mb-4 font-mono text-[11px] tracking-[0.25em] text-paper/50 uppercase">
              Explore
            </p>
            <ul className="space-y-2">
              {nav.map((n) => (
                <li key={n.to}>
                  <Link
                    to={n.to}
                    className="text-paper/80 transition-colors hover:text-slay"
                  >
                    <span className="mr-2 font-mono text-xs text-slay">{n.num}</span>
                    {n.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="md:col-span-3">
            <p className="mb-4 font-mono text-[11px] tracking-[0.25em] text-paper/50 uppercase">
              Follow
            </p>
            <ul className="space-y-2">
              {contact.socials.map((s) => (
                <li key={s.name}>
                  {s.url ? (
                    <a
                      href={s.url}
                      target="_blank"
                      rel="noreferrer"
                      className="text-paper/80 transition-colors hover:text-slay"
                    >
                      {s.name}
                    </a>
                  ) : (
                    <span className="text-paper/50">
                      {s.name}{' '}
                      <span className="font-mono text-[10px] tracking-widest uppercase">
                        (link soon)
                      </span>
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <p
          aria-hidden
          className="font-display mt-24 text-[clamp(2rem,8vw,7.25rem)] leading-[0.8] font-black tracking-[-0.04em] whitespace-nowrap uppercase select-none"
        >
          Media<span className="text-slay">/</span>Slayer
        </p>

        <div className="mt-10 flex flex-col gap-2 border-t border-white/10 pt-6 font-mono text-[11px] tracking-[0.18em] text-paper/50 uppercase sm:flex-row sm:justify-between">
          <span>{brand.descriptor}</span>
          <span>© {new Date().getFullYear()} {brand.name}</span>
        </div>
      </div>
    </footer>
  )
}
