import { createFileRoute, Link } from '@tanstack/react-router'
import { ArrowUpRight } from 'lucide-react'
import { strategy } from '@/content/site'
import { PageHero } from '@/components/site/page-hero'
import { Reveal } from '@/components/site/reveal'
import { MediaSlot, TextSlot } from '@/components/site/placeholder'
import { SectionLabel } from '@/components/site/section-label'
import { cn } from '@/lib/utils'

export const Route = createFileRoute('/strategy')({
  head: () => ({ meta: [{ title: 'Strategy & Approach — MEDIA SLAYER' }] }),
  component: StrategyPage,
})

const steps = [
  { id: 'research', label: 'Research' },
  { id: 'audience', label: 'Target Audience' },
  { id: 'objectives', label: 'Objectives' },
  { id: 'pillars', label: 'Content Pillars' },
  { id: 'social-strategy', label: 'Social Strategy' },
]

function StrategyPage() {
  return (
    <>
      <PageHero
        num="04"
        eyebrow="Strategy & Approach"
        title="Strategy"
        accent="& approach."
        intro="Every post we made for EXMAG traces back to a plan: research first, then audience, objectives, content pillars and a role for each platform."
      >
        <nav aria-label="Strategy steps" className="mt-16">
          <ol className="grid grid-cols-2 border-t border-l border-foreground sm:grid-cols-3 lg:grid-cols-5">
            {steps.map((s, i) => (
              <li key={s.id} className="border-r border-b border-foreground">
                <a
                  href={`#${s.id}`}
                  className="group flex h-full flex-col gap-6 p-4 transition-colors hover:bg-slay hover:text-white sm:p-5"
                >
                  <span className="font-mono text-xs text-slay group-hover:text-white">
                    Step 0{i + 1}
                  </span>
                  <span className="font-display text-lg leading-none font-black uppercase sm:text-xl">
                    {s.label}
                  </span>
                </a>
              </li>
            ))}
          </ol>
        </nav>
      </PageHero>

      {/* Research */}
      <Block id="research" step="01" title="Research" dark>
        <div className="grid gap-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <div className="aspect-[4/3] overflow-hidden">
              <img
                src="/.netlify/images?url=/img/strategy.jpg&w=1000&fm=webp&q=78"
                alt="Storyboard sketches and a mood board used during planning"
                loading="lazy"
                className="size-full object-cover"
              />
            </div>
            <div className="mt-6 text-paper/70">
              <TextSlot
                value={strategy.research.intro}
                hint="Summary of the research behind the campaign."
              />
            </div>
          </Reveal>
          <ol className="space-y-px lg:col-span-6 lg:col-start-7">
            {strategy.research.slots.map((r, i) => (
              <Reveal as="li" key={r.label} delay={i * 90} className="border-t border-white/15 py-8">
                <div className="flex gap-6">
                  <span className="font-mono text-xs text-slay">R{i + 1}</span>
                  <div>
                    <h3 className="font-display text-2xl leading-none font-black uppercase">
                      {r.label}
                    </h3>
                    <div className="mt-4 text-paper/70">
                      <TextSlot hint={r.hint} />
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </Block>

      {/* Audience */}
      <Block id="audience" step="02" title="Target Audience">
        <div className="grid gap-6 md:grid-cols-12">
          {[strategy.audience.primary, strategy.audience.secondary].map((a, i) => (
            <Reveal
              key={a.label}
              delay={i * 120}
              className={cn(
                'grid gap-6 border border-foreground p-6 sm:grid-cols-[10rem_1fr] sm:p-8',
                i === 0 ? 'md:col-span-7' : 'md:col-span-5 md:mt-16',
              )}
            >
              <div className="aspect-[3/4] sm:aspect-auto sm:h-full sm:min-h-48">
                <MediaSlot kind="portrait" label="Persona image" />
              </div>
              <div>
                <span
                  className={cn(
                    'inline-block px-2 py-1 font-mono text-[10px] tracking-[0.2em] uppercase',
                    i === 0 ? 'bg-slay text-white' : 'bg-ink text-paper',
                  )}
                >
                  {i === 0 ? 'Primary' : 'Secondary'}
                </span>
                <h3 className="font-display mt-5 text-2xl leading-none font-black uppercase sm:text-3xl">
                  {a.label}
                </h3>
                <dl className="mt-6 space-y-4 text-sm">
                  {['Who they are', 'What they need', 'Where they are online'].map((k) => (
                    <div key={k}>
                      <dt className="mb-1 font-mono text-[10px] tracking-[0.2em] text-muted-foreground uppercase">
                        {k}
                      </dt>
                      <dd>
                        <TextSlot hint={a.hint} />
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </Reveal>
          ))}
        </div>
      </Block>

      {/* Objectives */}
      <Block id="objectives" step="03" title="Communication Objectives">
        <ol className="border-t border-foreground">
          {strategy.objectives.map((o, i) => (
            <Reveal
              as="li"
              key={o.label}
              delay={i * 90}
              className="group grid items-center gap-4 border-b border-foreground py-8 sm:grid-cols-[8rem_1fr_1fr]"
            >
              <span className="font-display text-[clamp(3rem,6vw,5rem)] leading-none font-black text-slay transition-transform duration-500 group-hover:-translate-y-1 motion-reduce:transition-none">
                0{i + 1}
              </span>
              <h3 className="font-display text-2xl leading-none font-black uppercase sm:text-3xl">
                {o.label}
              </h3>
              <TextSlot hint={o.hint} />
            </Reveal>
          ))}
        </ol>
      </Block>

      {/* Pillars */}
      <Block id="pillars" step="04" title="Content Pillars" dark>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-12 lg:grid-rows-2">
          {strategy.pillars.map((p, i) => (
            <Reveal
              key={p.label}
              delay={i * 90}
              className={cn(
                'group relative flex min-h-56 flex-col justify-between overflow-hidden p-6 transition-transform duration-500 hover:-translate-y-1 motion-reduce:transition-none sm:p-8',
                i === 0 && 'bg-slay text-white lg:col-span-5 lg:row-span-2',
                i === 1 && 'bg-paper text-ink lg:col-span-7',
                i === 2 && 'border border-white/20 lg:col-span-4',
                i === 3 && 'bg-ink-2 lg:col-span-3',
              )}
            >
              <span className="font-mono text-xs opacity-70">Pillar 0{i + 1}</span>
              <span
                aria-hidden
                className="font-display pointer-events-none absolute -right-4 -bottom-8 text-[9rem] leading-none font-black opacity-10"
              >
                {i + 1}
              </span>
              <div className="relative">
                <h3
                  className={cn(
                    'font-display leading-none font-black uppercase',
                    i === 0 ? 'text-[clamp(2rem,4vw,3.5rem)]' : 'text-2xl sm:text-3xl',
                  )}
                >
                  {p.label}
                </h3>
                <div className="mt-4">
                  <TextSlot hint={p.hint} />
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </Block>

      {/* Social strategy */}
      <Block id="social-strategy" step="05" title="Social Media Strategy">
        <div className="grid gap-px border border-foreground bg-foreground md:grid-cols-3">
          {strategy.platforms.map((p, i) => (
            <Reveal key={p.name} delay={i * 100} className="flex flex-col bg-background p-6 sm:p-8">
              <span className="font-mono text-xs text-slay">0{i + 1}</span>
              <h3 className="font-display mt-10 text-4xl leading-none font-black uppercase">
                {p.name}
              </h3>
              <dl className="mt-8 flex-1 space-y-5 text-sm">
                {['Platform role', 'Content format', 'Posting rhythm'].map((k) => (
                  <div key={k}>
                    <dt className="mb-1 font-mono text-[10px] tracking-[0.2em] text-muted-foreground uppercase">
                      {k}
                    </dt>
                    <dd>
                      <TextSlot hint={p.hint} />
                    </dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          ))}
        </div>
        <Reveal className="mt-12">
          <Link
            to="/social"
            className="group inline-flex items-center gap-3 bg-ink px-6 py-4 font-mono text-xs tracking-[0.16em] text-paper uppercase transition-colors hover:bg-slay"
          >
            See the content
            <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </Reveal>
      </Block>
    </>
  )
}

function Block({
  id,
  step,
  title,
  dark,
  children,
}: {
  id: string
  step: string
  title: string
  dark?: boolean
  children: React.ReactNode
}) {
  return (
    <section
      id={id}
      className={cn(
        'scroll-mt-16 bg-background py-24 text-foreground sm:py-32',
        dark && 'dark',
      )}
    >
      <div className="mx-auto max-w-content px-5 sm:px-8">
        <Reveal className="mb-14 flex flex-wrap items-end justify-between gap-6">
          <div>
            <SectionLabel num={`Step ${step}`} className="mb-6 text-muted-foreground">
              Strategy & Approach
            </SectionLabel>
            <h2 className="font-display text-[clamp(1.6rem,5vw,4.75rem)] leading-[0.9] font-black tracking-[-0.02em] uppercase">
              {title}
              <span className="text-slay">.</span>
            </h2>
          </div>
        </Reveal>
        {children}
      </div>
    </section>
  )
}
