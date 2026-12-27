import { cn } from '@/lib/utils'

export function Marquee({
  items,
  className,
  speed = 32,
}: {
  items: string[]
  className?: string
  speed?: number
}) {
  const row = (hidden: boolean) => (
    <div className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
      {items.map((t, i) => (
        <span key={i} className="flex items-center">
          <span className="px-6 whitespace-nowrap">{t}</span>
          <span className="inline-block size-3 rotate-45 bg-current" />
        </span>
      ))}
    </div>
  )
  return (
    <div className={cn('overflow-hidden', className)}>
      <div
        className="marquee-track"
        style={{ '--marquee-speed': `${speed}s` } as React.CSSProperties}
      >
        {row(false)}
        {row(true)}
      </div>
    </div>
  )
}
