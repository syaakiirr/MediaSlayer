import { ImageIcon, Play, Video, User } from 'lucide-react'
import { cn } from '@/lib/utils'

type Kind = 'photo' | 'video' | 'portrait' | 'design'

const icons = { photo: ImageIcon, video: Video, portrait: User, design: ImageIcon }

/**
 * Branded media placeholder. Shows the uploaded image/video when `src` is set,
 * otherwise a hatched frame that tells the team what goes here.
 */
export function MediaSlot({
  src,
  kind = 'photo',
  label,
  className,
  tone = 'light',
  alt = '',
}: {
  src?: string
  kind?: Kind
  label?: string
  className?: string
  tone?: 'light' | 'dark' | 'red'
  alt?: string
}) {
  if (src) {
    const isVideo = /\.(mp4|webm|mov)$/i.test(src)
    return isVideo ? (
      <video
        src={src}
        className={cn('size-full object-cover', className)}
        muted
        loop
        playsInline
        controls
      />
    ) : (
      <img
        src={`/.netlify/images?url=${encodeURIComponent(src)}&w=1200&fm=webp`}
        alt={alt}
        loading="lazy"
        className={cn('size-full object-cover', className)}
      />
    )
  }

  const Icon = icons[kind]
  return (
    <div
      role="img"
      aria-label={`${label ?? kind} placeholder`}
      className={cn(
        'hatch relative flex size-full flex-col items-center justify-center gap-3 overflow-hidden',
        tone === 'light' && 'bg-muted text-ink/50',
        tone === 'dark' && 'bg-ink-2 text-paper/45',
        tone === 'red' && 'bg-slay text-white/80',
        className,
      )}
    >
      {kind === 'video' ? (
        <span className="grid size-14 place-items-center rounded-full border border-current transition-transform duration-500 group-hover:scale-110 motion-reduce:transition-none">
          <Play className="size-5 translate-x-0.5" />
        </span>
      ) : (
        <Icon className="size-7" strokeWidth={1.25} />
      )}
      <span className="px-4 text-center font-mono text-[10px] tracking-[0.2em] uppercase">
        {label ?? 'Upload coming soon'}
      </span>
      <span className="pointer-events-none absolute top-3 left-3 size-3 border-t border-l border-current" />
      <span className="pointer-events-none absolute top-3 right-3 size-3 border-t border-r border-current" />
      <span className="pointer-events-none absolute bottom-3 left-3 size-3 border-b border-l border-current" />
      <span className="pointer-events-none absolute right-3 bottom-3 size-3 border-r border-b border-current" />
    </div>
  )
}

/** Inline text placeholder for copy the team will add later. */
export function TextSlot({
  value,
  hint,
  className,
}: {
  value?: string
  hint: string
  className?: string
}) {
  if (value) return <span className={className}>{value}</span>
  return (
    <span
      className={cn(
        'inline-flex items-start gap-2 border border-dashed border-current/30 px-3 py-2 font-mono text-xs leading-relaxed tracking-wide opacity-70',
        className,
      )}
    >
      <span className="mt-1.5 inline-block size-1.5 shrink-0 bg-slay" />
      <span>[ To be added ] {hint}</span>
    </span>
  )
}
