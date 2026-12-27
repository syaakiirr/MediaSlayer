import { createFileRoute, Link } from '@tanstack/react-router'
import { ArrowDown, ArrowUpRight } from 'lucide-react'
import { brand, home, nav } from '@/content/site'
import { Reveal } from '@/components/site/reveal'
import { MediaSlot } from '@/components/site/placeholder'
import { Marquee } from '@/components/site/marquee'
import { SectionLabel } from '@/components/site/section-label'

export const Route = createFileRoute('/')({
  component: Home,
})

const cdn = (file: string, w: number) =>
  `/.netlify/images?url=/img/${file}&w=${w}&fm=webp&q=78`

function Home() {
  return (
    <>
      <Hero />
      <Marquee
        items={['We create', 'We connect', 'We make an impact', 'Strategy', 'Creativity', 'Purpose']}
        className="bg-slay py-4 font-display text-xl font-black text-white uppercase sm:text-2xl"
      />
      <Intro />
      <Featured />
      <SectionIndex />
      <StrategyTeaser />
    </>
  )
}

function Hero() {
  const lines = ['WE CREATE.', 'WE CONNECT.', 'WE MAKE AN', 'IMPACT.']
  return (
    <section className="dark relative isolate flex min-h-svh flex-col overflow-hidden bg-ink pt-16 text-paper">
      <img
        src={cdn('hero.jpg', 2000)}
        srcSet={`${cdn('hero.jpg', 900)} 900w, ${cdn('hero.jpg', 1400)} 1400w, ${cdn('hero.jpg', 2000)} 2000w`}
        sizes="100vw"
        alt=""
        fetchPriority="high"
        className="absolute inset-0 -z-10 size-full object-cover object-[70%_center] opacity-90"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-ink via-ink/75 to-ink/10" />
      <div className="absolute inset-x-0 bottom-0 -z-10 h-1/3 bg-gradient-to-t from-ink to-transparent" />

      <div className="mx-auto flex w-full max-w-content flex-1 flex-col px-5 sm:px-8">
        <div className="flex items-center justify-between pt-8 font-mono text-[11px] tracking-[0.22em] text-paper/60 uppercase">
          <span>{brand.descriptor}</span>
          <span className="hidden sm:inline">Portfolio — Vol. 01</span>
        </div>

        <div className="flex flex-1 flex-col justify-center py-12">
          <h1 className="font-display text-[clamp(1.9rem,7.6vw,8rem)] leading-[0.86] font-black tracking-[-0.035em]">
            {lines.map((l, i) => (
              <span key={l} className="line-mask">
                <span
                  style={{ '--d': `${150 + i * 110}ms` } as React.CSSProperties}
                  className={
                    i === 3
                      ? 'text-slay'
                      : i === 1
                        ? 'text-outline-paper'
                        : undefined
                  }
                >
                  {l}
                </span>
              </span>
            ))}
          </h1>

          <div className="mt-10 grid gap-8 md:grid-cols-12 md:items-end">
            <p className="animate-in fade-in slide-in-from-bottom-3 fill-mode-both font-serif text-2xl leading-snug text-paper/85 italic delay-700 duration-700 md:col-span-5">
              {brand.tagline}
            </p>
            <div className="animate-in fade-in slide-in-from-bottom-3 fill-mode-both flex flex-wrap gap-3 delay-[850ms] duration-700 md:col-span-6 md:col-start-7 md:justify-end">
              <Link
                to="/works"
                className="group inline-flex items-center gap-3 bg-slay px-6 py-4 font-mono text-xs tracking-[0.16em] text-white uppercase transition-colors hover:bg-paper hover:text-ink"
              >
                See our work
                <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
              <Link
                to="/team"
                className="inline-flex items-center gap-3 border border-paper/30 px-6 py-4 font-mono text-xs tracking-[0.16em] uppercase transition-colors hover:border-paper hover:bg-paper hover:text-ink"
              >
                Meet the team
              </Link>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-white/15 py-5 font-mono text-[11px] tracking-[0.22em] text-paper/60 uppercase">
          <a href="#intro" className="inline-flex items-center gap-2 hover:text-slay">
            <ArrowDown className="size-3.5 animate-bounce motion-reduce:animate-none" />
            Scroll
          </a>
          <span>Client — EXMAG</span>
        </div>
      </div>
    </section>
  )
}

function Intro() {
  return (
    <section id="intro" className="scroll-mt-16 bg-background py-24 sm:py-36">
      <div className="mx-auto grid max-w-content gap-14 px-5 sm:px-8 md:grid-cols-12">
        <Reveal className="md:col-span-7">
          <SectionLabel num="01" className="mb-8 text-muted-foreground">
            Who we are
          </SectionLabel>
          <h2 className="font-display text-[clamp(2rem,4.6vw,4.5rem)] leading-[0.95] font-black tracking-[-0.02em] uppercase">
            We don&rsquo;t just create content.
          </h2>
          <p className="mt-5 font-serif text-[clamp(1.6rem,3.2vw,3rem)] leading-[1.05] text-slay italic">
            We create with strategy, creativity and purpose.
          </p>
        </Reveal>
        <Reveal delay={150} className="flex flex-col justify-end md:col-span-4 md:col-start-9">
          <p className="text-lg leading-relaxed text-muted-foreground">{home.intro}</p>
          <Link
            to="/about"
            className="group mt-8 inline-flex items-center gap-2 self-start border-b-2 border-slay pb-1 font-mono text-xs tracking-[0.16em] uppercase"
          >
            About Media Slayer
            <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </Reveal>
      </div>
    </section>
  )
}

function Featured() {
  const f = home.featured
  return (
    <section className="dark relative bg-ink py-24 text-paper sm:py-32">
      <div className="mx-auto max-w-content px-5 sm:px-8">
        <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
          <SectionLabel num="★" className="text-paper/60">
            {f.label}
          </SectionLabel>
          <span className="font-mono text-[11px] tracking-[0.22em] text-paper/50 uppercase">
            Client · {f.client}
          </span>
        </div>

        <div className="grid gap-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-8">
            <Link
              to="/social"
              className="group relative block aspect-video overflow-hidden"
              aria-label={`${f.title} — view social media portfolio`}
            >
              <div className="size-full transition-transform duration-700 group-hover:scale-[1.03] motion-reduce:transition-none">
                <MediaSlot
                  src={f.video || f.poster}
                  kind="video"
                  tone="dark"
                  label="Featured video — upload coming soon"
                />
              </div>
              <span className="absolute top-0 left-0 bg-slay px-3 py-1.5 font-mono text-[10px] tracking-[0.2em] text-white uppercase">
                EXMAG × Media Slayer
              </span>
            </Link>
          </Reveal>

          <Reveal delay={150} className="flex flex-col justify-between gap-10 lg:col-span-4">
            <div>
              <h2 className="font-display text-[clamp(2rem,3.6vw,3.25rem)] leading-[0.92] font-black tracking-[-0.02em] uppercase">
                {f.title}
              </h2>
              <p className="mt-6 text-lg leading-relaxed text-paper/70">{f.summary}</p>
            </div>
            <ul className="divide-y divide-white/10 border-y border-white/10">
              {(
                [
                  ['/strategy', 'The strategy'],
                  ['/social', 'Social media content'],
                  ['/works', 'Creative works'],
                ] as const
              ).map(([to, label]) => (
                <li key={to}>
                  <Link
                    to={to}
                    className="group flex items-center justify-between py-4 font-mono text-xs tracking-[0.16em] uppercase transition-colors hover:text-slay"
                  >
                    {label}
                    <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </Link>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

function SectionIndex() {
  const items = nav.filter((n) => n.to !== '/')
  return (
    <section className="bg-background py-24 sm:py-32">
      <div className="mx-auto max-w-content px-5 sm:px-8">
        <div className="mb-14 grid gap-6 md:grid-cols-12">
          <Reveal className="md:col-span-6">
            <SectionLabel num="02—08" className="mb-6 text-muted-foreground">
              Explore
            </SectionLabel>
            <h2 className="font-display text-[clamp(2.25rem,5vw,4.75rem)] leading-[0.9] font-black tracking-[-0.02em] uppercase">
              Inside the <span className="text-slay">portfolio</span>
            </h2>
          </Reveal>
        </div>

        <ul className="border-t border-foreground">
          {items.map((n, i) => (
            <Reveal as="li" key={n.to} delay={i * 50} className="border-b border-foreground">
              <Link
                to={n.to}
                className="group relative grid grid-cols-[3rem_1fr_auto] items-center gap-4 overflow-hidden py-6 sm:grid-cols-[5rem_1fr_1fr_auto] sm:py-8"
              >
                <span className="absolute inset-0 -z-0 origin-bottom scale-y-0 bg-slay transition-transform duration-500 ease-[cubic-bezier(0.7,0,0.2,1)] group-hover:scale-y-100 motion-reduce:transition-none" />
                <span className="relative font-mono text-sm text-slay transition-colors group-hover:text-white">
                  {n.num}
                </span>
                <span className="font-display relative text-[clamp(1.5rem,3.6vw,3.25rem)] leading-none font-black uppercase transition-[color,transform] duration-500 group-hover:translate-x-3 group-hover:text-white motion-reduce:transition-none">
                  {n.label}
                </span>
                <span className="relative hidden text-muted-foreground transition-colors group-hover:text-white/85 sm:block">
                  {n.blurb}
                </span>
                <ArrowUpRight className="relative size-6 transition-[color,transform] duration-500 group-hover:rotate-45 group-hover:text-white motion-reduce:transition-none sm:size-8" />
              </Link>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}

function StrategyTeaser() {
  return (
    <section className="relative overflow-hidden bg-background pb-24 sm:pb-32">
      <div className="mx-auto grid max-w-content items-center gap-10 px-5 sm:px-8 lg:grid-cols-12">
        <Reveal className="relative lg:col-span-7">
          <div className="aspect-[4/3] overflow-hidden">
            <img
              src={cdn('strategy.jpg', 1400)}
              srcSet={`${cdn('strategy.jpg', 800)} 800w, ${cdn('strategy.jpg', 1400)} 1400w`}
              sizes="(min-width: 1024px) 58vw, 100vw"
              alt="Storyboards, sticky notes and a mood board laid out on a dark desk"
              loading="lazy"
              className="size-full object-cover"
            />
          </div>
          <span className="absolute -bottom-5 left-6 bg-ink px-4 py-3 font-mono text-[11px] tracking-[0.2em] text-paper uppercase">
            Research → Insight → Content
          </span>
        </Reveal>
        <Reveal delay={150} className="lg:col-span-4 lg:col-start-9">
          <h2 className="font-display text-[clamp(2.25rem,4.5vw,4rem)] leading-[0.9] font-black tracking-[-0.02em] uppercase">
            Strategy <span className="text-outline">first.</span>
            <br />
            Content <span className="text-slay">second.</span>
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
            See how we researched EXMAG&rsquo;s audience, set communication
            objectives and built content pillars for each platform.
          </p>
          <Link
            to="/strategy"
            className="group mt-8 inline-flex items-center gap-3 bg-ink px-6 py-4 font-mono text-xs tracking-[0.16em] text-paper uppercase transition-colors hover:bg-slay"
          >
            Strategy & Approach
            <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </Reveal>
      </div>
    </section>
  )
}
