import { useEffect, useState } from 'react'
import { Link } from '@tanstack/react-router'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet'
import { brand, nav } from '@/content/site'
import { cn } from '@/lib/utils'
import { Logo } from './logo'

export function SiteHeader() {
  const [hidden, setHidden] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    let last = window.scrollY
    const onScroll = () => {
      const y = window.scrollY
      setScrolled(y > 24)
      setHidden(y > 200 && y > last)
      last = y
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const links = nav.filter((n) => n.to !== '/contact')

  return (
    <header
      className={cn(
        'dark fixed inset-x-0 top-0 z-50 text-paper transition-[transform,background-color,border-color] duration-500 motion-reduce:transition-none',
        hidden && !open ? '-translate-y-full' : 'translate-y-0',
        scrolled
          ? 'border-b border-white/10 bg-ink/90 backdrop-blur-md'
          : 'border-b border-transparent bg-ink',
      )}
    >
      <div className="mx-auto flex h-16 max-w-content items-center justify-between gap-6 px-5 sm:px-8">
        <Link to="/" aria-label={`${brand.name} home`} className="shrink-0">
          <Logo />
        </Link>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {links.map((n) => (
              <li key={n.to}>
                <Link
                  to={n.to}
                  activeOptions={{ exact: n.to === '/' }}
                  className="group relative block px-2.5 py-2 font-mono text-[11px] tracking-[0.14em] text-paper/70 uppercase transition-colors hover:text-paper data-[status=active]:text-paper xl:px-3"
                >
                  <span className="mr-1 text-slay">{n.num}</span>
                  {n.short}
                  <span className="absolute inset-x-2.5 bottom-1 h-px origin-left scale-x-0 bg-slay transition-transform duration-300 group-hover:scale-x-100 group-data-[status=active]:scale-x-100 motion-reduce:transition-none" />
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <Link
            to="/contact"
            className="group hidden items-center gap-2 bg-slay px-4 py-2.5 font-mono text-[11px] tracking-[0.14em] text-white uppercase transition-colors hover:bg-paper hover:text-ink sm:inline-flex"
          >
            08 Contact
            <ArrowUpRight className="size-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>

          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <button
                type="button"
                aria-label="Open menu"
                className="grid size-10 place-items-center border border-white/20 text-paper transition-colors hover:border-slay hover:bg-slay lg:hidden"
              >
                <Menu className="size-5" />
              </button>
            </SheetTrigger>
            <SheetContent
              side="top"
              showCloseButton={false}
              className="dark h-svh max-h-svh overflow-y-auto border-0 bg-ink text-paper"
            >
              <div className="flex h-16 items-center justify-between px-5 sm:px-8">
                <Logo />
                <SheetClose asChild>
                  <button
                    type="button"
                    aria-label="Close menu"
                    className="grid size-10 place-items-center border border-white/20 transition-colors hover:border-slay hover:bg-slay"
                  >
                    <X className="size-5" />
                  </button>
                </SheetClose>
              </div>
              <SheetTitle className="sr-only">Menu</SheetTitle>
              <SheetDescription className="sr-only">
                Navigate to any section of the MEDIA SLAYER site.
              </SheetDescription>
              <nav aria-label="Mobile" className="px-5 pb-10 sm:px-8">
                <ul className="divide-y divide-white/10 border-y border-white/10">
                  {nav.map((n, i) => (
                    <li
                      key={n.to}
                      className="animate-in fade-in slide-in-from-bottom-4 fill-mode-both duration-500"
                      style={{ animationDelay: `${80 + i * 45}ms` }}
                    >
                      <Link
                        to={n.to}
                        activeOptions={{ exact: n.to === '/' }}
                        onClick={() => setOpen(false)}
                        className="group flex items-baseline gap-4 py-4 data-[status=active]:text-slay"
                      >
                        <span className="font-mono text-xs text-slay">{n.num}</span>
                        <span className="font-display text-[clamp(1.6rem,6vw,2.6rem)] leading-none font-black uppercase transition-transform duration-300 group-hover:translate-x-2 motion-reduce:transition-none">
                          {n.label}
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
                <p className="mt-8 max-w-sm font-serif text-xl text-paper/60 italic">
                  {brand.tagline}
                </p>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  )
}
