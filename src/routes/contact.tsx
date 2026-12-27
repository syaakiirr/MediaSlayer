import { createFileRoute } from '@tanstack/react-router'
import { ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react'
import { brand, contact } from '@/content/site'
import { Reveal } from '@/components/site/reveal'
import { SectionLabel } from '@/components/site/section-label'

export const Route = createFileRoute('/contact')({
  head: () => ({ meta: [{ title: 'Contact — MEDIA SLAYER' }] }),
  component: ContactPage,
})

function ContactPage() {
  const details = [
    {
      icon: Mail,
      label: 'Email',
      value: contact.email,
      href: contact.email ? `mailto:${contact.email}` : '',
      hint: 'Team email — to be added',
    },
    {
      icon: Phone,
      label: 'Phone',
      value: contact.phone,
      href: contact.phone ? `tel:${contact.phone.replace(/\s/g, '')}` : '',
      hint: 'Contact number — to be added',
    },
    {
      icon: MapPin,
      label: 'Based at',
      value: contact.location,
      href: '',
      hint: '',
    },
  ]

  return (
    <>
      <section className="dark relative overflow-hidden bg-ink pt-32 pb-20 text-paper sm:pt-40">
        <span
          aria-hidden
          className="font-display pointer-events-none absolute -top-6 right-[-0.05em] text-[clamp(10rem,32vw,30rem)] leading-none font-black text-slay/15 select-none"
        >
          08
        </span>
        <div className="relative mx-auto max-w-content px-5 sm:px-8">
          <SectionLabel num="08" className="mb-8 text-paper/60">
            Contact
          </SectionLabel>
          <h1 className="font-display text-[clamp(2rem,8vw,8rem)] leading-[0.88] font-black tracking-[-0.03em] uppercase">
            <span className="line-mask">
              <span>Let&rsquo;s make</span>
            </span>
            <span className="line-mask">
              <span style={{ '--d': '120ms' } as React.CSSProperties}>
                an <span className="text-slay">impact.</span>
              </span>
            </span>
          </h1>
          <p className="mt-10 max-w-xl font-serif text-2xl leading-snug text-paper/75 italic">
            {brand.tagline}
          </p>
        </div>
      </section>

      <section className="bg-background py-24 sm:py-32">
        <div className="mx-auto grid max-w-content gap-16 px-5 sm:px-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <SectionLabel className="mb-8 text-muted-foreground">Reach the team</SectionLabel>
            <ul className="border-t border-foreground">
              {details.map((d, i) => {
                const body = (
                  <>
                    <d.icon className="size-6 text-slay" strokeWidth={1.5} />
                    <span className="font-mono text-[11px] tracking-[0.2em] text-muted-foreground uppercase">
                      {d.label}
                    </span>
                    <span className="font-display text-[clamp(1.25rem,2.6vw,2.25rem)] leading-tight font-black break-all uppercase sm:break-normal">
                      {d.value || (
                        <span className="font-mono text-sm font-normal tracking-wide text-muted-foreground normal-case">
                          [ {d.hint} ]
                        </span>
                      )}
                    </span>
                  </>
                )
                return (
                  <Reveal as="li" key={d.label} delay={i * 90} className="border-b border-foreground">
                    {d.href ? (
                      <a
                        href={d.href}
                        className="grid grid-cols-[2rem_1fr] items-center gap-x-5 gap-y-2 py-8 transition-colors hover:text-slay sm:grid-cols-[2rem_8rem_1fr]"
                      >
                        {body}
                      </a>
                    ) : (
                      <div className="grid grid-cols-[2rem_1fr] items-center gap-x-5 gap-y-2 py-8 sm:grid-cols-[2rem_8rem_1fr]">
                        {body}
                      </div>
                    )}
                  </Reveal>
                )
              })}
            </ul>
          </div>

          <div className="lg:col-span-4 lg:col-start-9">
            <SectionLabel className="mb-8 text-muted-foreground">Follow our work</SectionLabel>
            <ul className="grid gap-3">
              {contact.socials.map((s, i) => (
                <Reveal as="li" key={s.name} delay={i * 90}>
                  {s.url ? (
                    <a
                      href={s.url}
                      target="_blank"
                      rel="noreferrer"
                      className="group flex items-center justify-between bg-ink px-6 py-6 text-paper transition-colors hover:bg-slay"
                    >
                      <span className="font-display text-2xl font-black uppercase">{s.name}</span>
                      <ArrowUpRight className="size-6 transition-transform group-hover:rotate-45" />
                    </a>
                  ) : (
                    <div className="hatch flex items-center justify-between border border-dashed border-foreground/30 px-6 py-6 text-foreground">
                      <span className="font-display text-2xl font-black uppercase">{s.name}</span>
                      <span className="font-mono text-[10px] tracking-[0.2em] text-muted-foreground uppercase">
                        Link soon
                      </span>
                    </div>
                  )}
                </Reveal>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </>
  )
}
