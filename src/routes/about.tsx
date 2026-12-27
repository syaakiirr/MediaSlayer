import { createFileRoute } from '@tanstack/react-router'
import { about, brand } from '@/content/site'
import { PageHero } from '@/components/site/page-hero'
import { Reveal } from '@/components/site/reveal'
import { MediaSlot, TextSlot } from '@/components/site/placeholder'
import { SectionLabel } from '@/components/site/section-label'

export const Route = createFileRoute('/about')({
  head: () => ({ meta: [{ title: 'About Us — MEDIA SLAYER' }] }),
  component: AboutPage,
})

function AboutPage() {
  return (
    <>
      <PageHero
        num="02"
        eyebrow="About Us"
        title="Content with"
        accent="a reason."
        intro={about.background}
      />

      {/* Background */}
      <section className="bg-background pb-24 sm:pb-32">
        <div className="mx-auto grid max-w-content gap-10 px-5 sm:px-8 md:grid-cols-12">
          <Reveal className="md:col-span-5">
            <div className="aspect-[4/5]">
              <MediaSlot kind="photo" label="Team group photo — upload coming soon" />
            </div>
          </Reveal>
          <Reveal delay={120} className="flex flex-col justify-end md:col-span-6 md:col-start-7">
            <SectionLabel className="mb-6 text-muted-foreground">Our background</SectionLabel>
            <p className="font-display text-[clamp(1.6rem,2.8vw,2.5rem)] leading-[1.05] font-black uppercase">
              A Digital Communication team from{' '}
              <span className="text-slay">Universiti Sains Malaysia</span>.
            </p>
            <div className="mt-8 text-lg leading-relaxed text-muted-foreground">
              <TextSlot
                value={about.backgroundMore}
                hint="Team background — how MEDIA SLAYER formed, the course or programme, and what the team set out to do."
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="dark bg-ink py-24 text-paper sm:py-32">
        <div className="mx-auto max-w-content sm:px-8">
        <div className="grid gap-px border-y border-white/10 bg-white/10 sm:border md:grid-cols-2">
          {(
            [
              ['Mission', about.mission, 'Our mission statement — what we do, for whom, and why.'],
              ['Vision', about.vision, 'Our vision statement — the future we are working towards.'],
            ] as const
          ).map(([title, value, hint], i) => (
            <Reveal key={title} delay={i * 120} className="bg-ink p-8 sm:p-12 lg:p-16">
              <SectionLabel num={`0${i + 1}`} className="mb-10 text-paper/60">
                {title}
              </SectionLabel>
              <h2 className="font-display text-[clamp(2.75rem,5.5vw,5rem)] leading-[0.85] font-black uppercase">
                {i === 0 ? (
                  title
                ) : (
                  <span className="text-outline-paper">{title}</span>
                )}
                <span className="text-slay">.</span>
              </h2>
              <div className="mt-10 font-serif text-2xl leading-snug text-paper/85 italic">
                <TextSlot value={value} hint={hint} className="not-italic" />
              </div>
            </Reveal>
          ))}
        </div>
        </div>
      </section>

      {/* Core values */}
      <section className="bg-background py-24 sm:py-32">
        <div className="mx-auto max-w-content px-5 sm:px-8">
          <div className="mb-16 grid gap-6 md:grid-cols-12">
            <Reveal className="md:col-span-7">
              <SectionLabel className="mb-6 text-muted-foreground">Core values</SectionLabel>
              <h2 className="font-display text-[clamp(2.25rem,5vw,4.75rem)] leading-[0.9] font-black tracking-[-0.02em] uppercase">
                What we <span className="text-slay">stand for</span>
              </h2>
            </Reveal>
            <Reveal delay={100} className="self-end md:col-span-4 md:col-start-9">
              <p className="font-serif text-xl text-muted-foreground italic">
                {brand.tagline}
              </p>
            </Reveal>
          </div>

          <ol className="grid gap-px border border-border bg-border sm:grid-cols-2 lg:grid-cols-6">
            {about.values.map((v, i) => (
              <Reveal
                as="li"
                key={v.title}
                delay={i * 70}
                className={
                  'group relative bg-background p-8 transition-colors duration-500 hover:bg-ink hover:text-paper motion-reduce:transition-none ' +
                  (i < 2 ? 'lg:col-span-3' : 'lg:col-span-2')
                }
              >
                <span className="font-mono text-xs text-slay">0{i + 1}</span>
                <h3 className="font-display mt-10 text-[clamp(1.75rem,3vw,2.75rem)] leading-none font-black uppercase">
                  {v.title}
                </h3>
                <p className="mt-4 max-w-xs text-muted-foreground transition-colors group-hover:text-paper/70">
                  {v.text}
                </p>
                <span className="absolute top-8 right-8 size-3 rotate-45 bg-slay transition-transform duration-500 group-hover:rotate-[225deg] motion-reduce:transition-none" />
              </Reveal>
            ))}
          </ol>
        </div>
      </section>
    </>
  )
}
