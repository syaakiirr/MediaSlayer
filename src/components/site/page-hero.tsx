import { SectionLabel } from './section-label'
import { cn } from '@/lib/utils'

/** Big asymmetric page opener used on every inner page. */
export function PageHero({
  num,
  eyebrow,
  title,
  accent,
  intro,
  dark = false,
  children,
}: {
  num: string
  eyebrow: string
  title: string
  accent?: string
  intro?: React.ReactNode
  dark?: boolean
  children?: React.ReactNode
}) {
  return (
    <section
      className={cn(
        'relative overflow-hidden bg-background pt-32 pb-16 text-foreground sm:pt-40 sm:pb-24',
        dark && 'dark',
      )}
    >
      <span
        aria-hidden
        className="font-display pointer-events-none absolute -top-6 right-[-0.05em] text-[clamp(10rem,32vw,30rem)] leading-none font-black text-slay/10 select-none"
      >
        {num}
      </span>
      <div className="relative mx-auto max-w-content px-5 sm:px-8">
        <SectionLabel num={num} className="mb-8 text-muted-foreground">
          {eyebrow}
        </SectionLabel>
        <h1 className="font-display max-w-[16ch] text-[clamp(2rem,8vw,8rem)] leading-[0.88] font-black tracking-[-0.03em] uppercase">
          <span className="line-mask">
            <span>{title}</span>
          </span>
          {accent && (
            <span className="line-mask">
              <span style={{ '--d': '120ms' } as React.CSSProperties} className="text-slay">
                {accent}
              </span>
            </span>
          )}
        </h1>
        {intro && (
          <div className="mt-10 grid gap-8 md:grid-cols-12">
            <div className="text-lg leading-relaxed text-muted-foreground md:col-span-6 md:col-start-6 lg:col-span-5 lg:col-start-7">
              {intro}
            </div>
          </div>
        )}
        {children}
      </div>
    </section>
  )
}
