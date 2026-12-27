import { createFileRoute, Link } from '@tanstack/react-router'
import { ArrowUpRight } from 'lucide-react'
import { team, type Member } from '@/content/site'
import { PageHero } from '@/components/site/page-hero'
import { Reveal } from '@/components/site/reveal'
import { MediaSlot } from '@/components/site/placeholder'
import { cn } from '@/lib/utils'

export const Route = createFileRoute('/team')({
  head: () => ({ meta: [{ title: 'Our Team — MEDIA SLAYER' }] }),
  component: TeamPage,
})

function TeamPage() {
  return (
    <>
      <PageHero
        num="07"
        eyebrow="Our Team"
        title="Six minds."
        accent="One team."
        dark
        intro="The people behind MEDIA SLAYER — each with a role, and each responsible for a part of the work."
      />

      <section className="dark bg-ink pb-24 text-paper sm:pb-32">
        <div className="mx-auto max-w-content px-5 sm:px-8">
          <ul className="grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
            {team.map((m, i) => (
              <Reveal
                as="li"
                key={m.id}
                delay={(i % 3) * 110}
                className={cn(i % 3 === 1 && 'lg:translate-y-20', i % 3 === 2 && 'lg:translate-y-8')}
              >
                <MemberCard member={m} index={i} />
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-background py-24 sm:py-32">
        <div className="mx-auto flex max-w-content flex-col items-start justify-between gap-8 px-5 sm:px-8 md:flex-row md:items-end">
          <Reveal>
            <h2 className="font-display text-[clamp(2.25rem,5vw,4.75rem)] leading-[0.9] font-black tracking-[-0.02em] uppercase">
              Want to work <span className="text-slay">with us?</span>
            </h2>
          </Reveal>
          <Reveal delay={120}>
            <Link
              to="/contact"
              className="group inline-flex items-center gap-3 bg-slay px-6 py-4 font-mono text-xs tracking-[0.16em] text-white uppercase transition-colors hover:bg-ink"
            >
              Contact the team
              <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  )
}

function MemberCard({ member, index }: { member: Member; index: number }) {
  const num = String(index + 1).padStart(2, '0')
  return (
    <article className="group">
      <div className="relative aspect-[4/5] overflow-hidden">
        <div className="size-full grayscale transition-[transform,filter] duration-700 group-hover:scale-[1.04] group-hover:grayscale-0 motion-reduce:transition-none">
          <MediaSlot
            src={member.photo}
            kind="portrait"
            tone="dark"
            label="Member photo — upload coming soon"
            alt={member.name}
          />
        </div>
        <span className="font-display absolute top-3 left-4 text-6xl leading-none font-black text-slay">
          {num}
        </span>

        {/* Responsibilities slide up on hover (always visible on touch screens) */}
        <div className="absolute inset-x-0 bottom-0 translate-y-0 bg-slay p-5 text-white transition-transform duration-500 ease-[cubic-bezier(0.7,0,0.2,1)] motion-reduce:transition-none lg:translate-y-full lg:group-focus-within:translate-y-0 lg:group-hover:translate-y-0">
          <p className="font-mono text-[10px] tracking-[0.2em] text-white/75 uppercase">
            Responsibilities
          </p>
          <p className="mt-2 text-sm leading-relaxed">
            {member.responsibilities || '[ To be added ] What this member is responsible for in the project.'}
          </p>
        </div>
      </div>

      <div className="mt-5 flex items-start justify-between gap-4 border-t border-white/15 pt-4">
        <div>
          <h3 className="font-display text-2xl leading-none font-black uppercase">
            {member.name || `Member ${num}`}
          </h3>
          <p className="mt-2 font-mono text-[11px] tracking-[0.16em] text-paper/60 uppercase">
            {member.position || 'Position — to be added'}
          </p>
        </div>
        <span className="mt-1 size-2.5 rotate-45 bg-slay transition-transform duration-500 group-hover:rotate-[225deg] motion-reduce:transition-none" />
      </div>
    </article>
  )
}
