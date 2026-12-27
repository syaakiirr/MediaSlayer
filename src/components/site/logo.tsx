import { cn } from '@/lib/utils'

export function Logo({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        'font-display inline-flex items-center gap-1 text-[15px] leading-none font-black tracking-tight uppercase',
        className,
      )}
    >
      Media
      <span aria-hidden className="mx-0.5 inline-block h-[1.1em] w-[3px] skew-x-[-18deg] bg-slay" />
      Slayer
    </span>
  )
}
