import { cn } from '@/lib/utils'

export function SectionLabel({
  num,
  children,
  className,
}: {
  num?: string
  children: React.ReactNode
  className?: string
}) {
  return (
    <p
      className={cn(
        'flex items-center gap-3 font-mono text-[11px] tracking-[0.25em] uppercase',
        className,
      )}
    >
      {num && <span className="text-slay">{num}</span>}
      <span className="h-px w-8 bg-current opacity-40" />
      <span>{children}</span>
    </p>
  )
}
