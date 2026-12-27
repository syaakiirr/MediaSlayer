import { useState } from 'react'
import { createFileRoute } from '@tanstack/react-router'
import { Plus } from 'lucide-react'
import { works, workCategories, type Work, type WorkCategory } from '@/content/site'
import { PageHero } from '@/components/site/page-hero'
import { Reveal } from '@/components/site/reveal'
import { MediaSlot, TextSlot } from '@/components/site/placeholder'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from '@/components/ui/dialog'
import { cn } from '@/lib/utils'

export const Route = createFileRoute('/works')({
  head: () => ({ meta: [{ title: 'Creative Works — MEDIA SLAYER' }] }),
  component: WorksPage,
})

type Filter = 'All' | WorkCategory

const shapeClass: Record<Work['shape'], string> = {
  wide: 'sm:col-span-2 lg:col-span-8 lg:row-span-2',
  tall: 'row-span-2 lg:col-span-4 lg:row-span-3',
  square: 'lg:col-span-4 lg:row-span-2',
}

const tones = ['dark', 'light', 'red', 'light', 'dark', 'light'] as const

function WorksPage() {
  const [filter, setFilter] = useState<Filter>('All')
  const [open, setOpen] = useState<Work | null>(null)
  const list = filter === 'All' ? works : works.filter((w) => w.category === filter)
  const filters: Filter[] = ['All', ...workCategories]

  return (
    <>
      <PageHero
        num="06"
        eyebrow="Creative Works"
        title="The"
        accent="gallery."
        intro="Promotional videos, posters, graphic designs and other creative materials produced for the campaign."
      />

      <section className="bg-background pb-24 sm:pb-32">
        <div className="mx-auto max-w-content px-5 sm:px-8">
          <div
            role="toolbar"
            aria-label="Filter works by category"
            className="mb-10 flex flex-wrap gap-2 border-y border-foreground py-4"
          >
            {filters.map((f) => {
              const count = f === 'All' ? works.length : works.filter((w) => w.category === f).length
              const active = f === filter
              return (
                <button
                  key={f}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setFilter(f)}
                  className={cn(
                    'flex items-center gap-2 border px-4 py-2.5 font-mono text-[11px] tracking-[0.14em] uppercase transition-colors',
                    active
                      ? 'border-slay bg-slay text-white'
                      : 'border-foreground/25 hover:border-foreground hover:bg-ink hover:text-paper',
                  )}
                >
                  {f}
                  <span className={cn('text-[10px]', active ? 'text-white/70' : 'text-slay')}>
                    {String(count).padStart(2, '0')}
                  </span>
                </button>
              )
            })}
          </div>

          {list.length === 0 ? (
            <div className="hatch grid min-h-64 place-items-center border border-dashed border-foreground/30 p-10 text-center">
              <p className="font-mono text-xs tracking-[0.16em] text-muted-foreground uppercase">
                No {filter.toLowerCase()} yet — add them in the site content file.
              </p>
            </div>
          ) : (
            <ul
              key={filter}
              className="grid grid-flow-dense auto-rows-[15rem] grid-cols-1 gap-3 sm:auto-rows-[13rem] sm:grid-cols-2 lg:auto-rows-[9.5rem] lg:grid-cols-12"
            >
              {list.map((w, i) => (
                <Reveal as="li" key={w.id} delay={(i % 6) * 60} className={shapeClass[w.shape]}>
                  <button
                    type="button"
                    onClick={() => setOpen(w)}
                    className="group relative block size-full overflow-hidden text-left"
                    aria-label={`Open ${w.title}`}
                  >
                    <div className="size-full transition-transform duration-700 group-hover:scale-[1.04] motion-reduce:transition-none">
                      <MediaSlot
                        src={w.media}
                        kind={w.category === 'Promotional Videos' ? 'video' : 'design'}
                        tone={tones[i % tones.length]}
                        label={w.category}
                      />
                    </div>
                    <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-ink/90 via-ink/20 to-transparent p-5 text-paper opacity-100 transition-opacity duration-500 lg:opacity-0 lg:group-hover:opacity-100 lg:group-focus-visible:opacity-100">
                      <span className="font-mono text-[10px] tracking-[0.2em] text-slay uppercase">
                        {w.category}
                      </span>
                      <span className="font-display mt-2 text-xl leading-none font-black uppercase">
                        {w.title}
                      </span>
                    </div>
                    <span className="absolute top-4 right-4 grid size-10 place-items-center bg-slay text-white transition-transform duration-500 group-hover:rotate-90 motion-reduce:transition-none">
                      <Plus className="size-5" />
                    </span>
                  </button>
                </Reveal>
              ))}
            </ul>
          )}
        </div>
      </section>

      <Dialog open={!!open} onOpenChange={(o) => !o && setOpen(null)}>
        <DialogContent className="dark max-w-[min(64rem,calc(100vw-2rem))] gap-0 overflow-hidden rounded-none border-white/10 bg-ink p-0 text-paper sm:max-w-[min(64rem,calc(100vw-2rem))]">
          {open && (
            <div className="grid md:grid-cols-[1.6fr_1fr]">
              <div className="aspect-video md:aspect-auto md:min-h-[26rem]">
                <MediaSlot
                  src={open.media}
                  kind={open.category === 'Promotional Videos' ? 'video' : 'design'}
                  tone="dark"
                  label={`${open.category} — upload coming soon`}
                />
              </div>
              <div className="flex flex-col gap-6 p-6 sm:p-8">
                <span className="font-mono text-[10px] tracking-[0.2em] text-slay uppercase">
                  {open.category}
                </span>
                <DialogTitle className="font-display text-3xl leading-none font-black uppercase">
                  {open.title}
                </DialogTitle>
                <DialogDescription asChild>
                  <div className="text-paper/70">
                    <TextSlot
                      value={open.description}
                      hint="Short description: the brief, the idea and where it was used."
                    />
                  </div>
                </DialogDescription>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </>
  )
}
