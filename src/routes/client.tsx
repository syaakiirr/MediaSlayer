import { useState } from 'react'
import { createFileRoute, Link } from '@tanstack/react-router'
import { ArrowUpRight, Nfc, ScanBarcode, Smartphone, Wifi } from 'lucide-react'
import { client } from '@/content/site'
import { PageHero } from '@/components/site/page-hero'
import { Reveal } from '@/components/site/reveal'
import { MediaSlot, TextSlot } from '@/components/site/placeholder'
import { SectionLabel } from '@/components/site/section-label'
import { cn } from '@/lib/utils'

export const Route = createFileRoute('/client')({
  head: () => ({ meta: [{ title: 'Our Client: EXMAG — MEDIA SLAYER' }] }),
  component: ClientPage,
})

const icons = {
  barcode: ScanBarcode,
  rfid: Nfc,
  mobile: Smartphone,
  wireless: Wifi,
} as const

const cdn = (w: number) => `/.netlify/images?url=/img/client-tech.jpg&w=${w}&fm=webp&q=78`

function ClientPage() {
  return (
    <>
      <PageHero
        num="03"
        eyebrow="Our Client"
        title={client.short}
        dark
        intro={
          <>
            <span className="text-foreground">{client.name}</span> — the client
            behind our digital communication project, working in the{' '}
            <span className="text-slay">AIDC</span> industry.
          </>
        }
      />

      {/* Company background */}
      <section className="bg-background py-24 sm:py-32">
        <div className="mx-auto grid max-w-content gap-12 px-5 sm:px-8 md:grid-cols-12">
          <Reveal className="md:col-span-4">
            <SectionLabel className="mb-6 text-muted-foreground">Company background</SectionLabel>
            <div className="aspect-square max-w-xs">
              <MediaSlot kind="design" label="EXMAG logo — upload coming soon" />
            </div>
          </Reveal>
          <Reveal delay={120} className="md:col-span-7 md:col-start-6">
            <h2 className="font-display text-[clamp(1.75rem,3.4vw,3rem)] leading-[0.95] font-black uppercase">
              {client.name}
            </h2>
            <div className="mt-8 text-lg leading-relaxed text-muted-foreground">
              <TextSlot
                value={client.background}
                hint="EXMAG company background — who they are, what they do and who they serve (from the client brief)."
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* Industry */}
      <section className="dark relative overflow-hidden bg-ink text-paper">
        <div className="grid lg:grid-cols-2">
          <Reveal className="relative min-h-[22rem] lg:min-h-[36rem]">
            <img
              src={cdn(1400)}
              srcSet={`${cdn(800)} 800w, ${cdn(1400)} 1400w`}
              sizes="(min-width: 1024px) 50vw, 100vw"
              alt="A handheld barcode scanner reading a label on a warehouse box with a red laser line"
              loading="lazy"
              className="absolute inset-0 size-full object-cover"
            />
          </Reveal>
          <Reveal delay={120} className="flex flex-col justify-center px-5 py-20 sm:px-12 lg:px-16">
            <SectionLabel className="mb-8 text-paper/60">The industry</SectionLabel>
            <h2 className="font-display text-[clamp(4rem,10vw,9rem)] leading-[0.8] font-black text-slay uppercase">
              AIDC
            </h2>
            <p className="font-display mt-4 text-[clamp(1.1rem,2vw,1.6rem)] leading-tight font-black uppercase">
              {client.industry.full}
            </p>
            <p className="mt-8 max-w-lg text-lg leading-relaxed text-paper/70">
              {client.industry.text}
            </p>
          </Reveal>
        </div>
      </section>

      <Solutions />

      <section className="bg-background pb-24 sm:pb-32">
        <div className="mx-auto max-w-content px-5 sm:px-8">
          <Reveal className="flex flex-col items-start justify-between gap-8 border-t border-foreground pt-10 md:flex-row md:items-end">
            <p className="font-display max-w-2xl text-[clamp(1.5rem,3vw,2.5rem)] leading-[1] font-black uppercase">
              How do you make AIDC <span className="text-slay">scroll-stopping?</span>
            </p>
            <Link
              to="/strategy"
              className="group inline-flex shrink-0 items-center gap-3 bg-slay px-6 py-4 font-mono text-xs tracking-[0.16em] text-white uppercase transition-colors hover:bg-ink"
            >
              Our strategy
              <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  )
}

function Solutions() {
  const [active, setActive] = useState(0)
  return (
    <section className="bg-background py-24 sm:py-32">
      <div className="mx-auto max-w-content px-5 sm:px-8">
        <Reveal className="mb-14 grid gap-6 md:grid-cols-12">
          <div className="md:col-span-7">
            <SectionLabel className="mb-6 text-muted-foreground">Solutions</SectionLabel>
            <h2 className="font-display text-[clamp(2.25rem,5vw,4.75rem)] leading-[0.9] font-black tracking-[-0.02em] uppercase">
              Four technologies, <span className="text-slay">one story</span>
            </h2>
          </div>
          <p className="self-end text-muted-foreground md:col-span-4 md:col-start-9">
            Hover or tap a solution to explore it.
          </p>
        </Reveal>

        <div className="flex flex-col gap-2 lg:h-[30rem] lg:flex-row">
          {client.solutions.map((s, i) => {
            const Icon = icons[s.key as keyof typeof icons]
            const isActive = active === i
            return (
              <button
                key={s.key}
                type="button"
                aria-expanded={isActive}
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                onClick={() => setActive(i)}
                className={cn(
                  'group relative flex flex-col overflow-hidden p-6 text-left transition-[flex-grow,background-color,color] duration-700 ease-[cubic-bezier(0.7,0,0.2,1)] motion-reduce:transition-none sm:p-8',
                  isActive
                    ? 'bg-slay text-white lg:flex-[3.2]'
                    : 'bg-ink text-paper hover:bg-ink-2 lg:flex-1',
                )}
              >
                <div className="flex items-start justify-between gap-4">
                  <span className="font-mono text-xs opacity-70">0{i + 1}</span>
                  <Icon
                    className={cn(
                      'size-8 shrink-0 transition-transform duration-700 motion-reduce:transition-none',
                      isActive ? 'scale-125' : 'text-slay',
                    )}
                    strokeWidth={1.5}
                  />
                </div>
                <h3
                  className={cn(
                    'font-display mt-6 leading-none font-black uppercase lg:mt-auto',
                    isActive ? 'text-[clamp(1.75rem,3vw,3rem)]' : 'text-xl lg:text-2xl',
                  )}
                >
                  {s.title}
                </h3>
                <div
                  className={cn(
                    'grid transition-[grid-template-rows,opacity] duration-700 motion-reduce:transition-none',
                    isActive ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0',
                  )}
                >
                  <div className="overflow-hidden">
                    <p className="mt-5 max-w-md text-base leading-relaxed text-white/90">
                      {s.text}
                    </p>
                    <div className="mt-5 max-w-md text-white">
                      <TextSlot
                        value={s.detail}
                        hint={`How EXMAG delivers ${s.title.toLowerCase()}.`}
                      />
                    </div>
                  </div>
                </div>
              </button>
            )
          })}
        </div>
      </div>
    </section>
  )
}
