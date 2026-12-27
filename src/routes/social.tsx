import { createFileRoute } from '@tanstack/react-router'
import {
  ArrowUpRight,
  Bookmark,
  Heart,
  MessageCircle,
  Music2,
  Repeat2,
  Send,
  Share2,
  ThumbsUp,
} from 'lucide-react'
import { social, type SocialPost } from '@/content/site'
import { PageHero } from '@/components/site/page-hero'
import { Reveal } from '@/components/site/reveal'
import { MediaSlot, TextSlot } from '@/components/site/placeholder'
import { SectionLabel } from '@/components/site/section-label'
import { cn } from '@/lib/utils'

export const Route = createFileRoute('/social')({
  head: () => ({ meta: [{ title: 'Social Media Portfolio — MEDIA SLAYER' }] }),
  component: SocialPage,
})

const platforms = [
  { id: 'tiktok', data: social.tiktok },
  { id: 'facebook', data: social.facebook },
  { id: 'threads', data: social.threads },
] as const

function SocialPage() {
  return (
    <>
      <PageHero
        num="05"
        eyebrow="Social Media Portfolio"
        title="Made for"
        accent="the feed."
        intro="Our content for EXMAG, platform by platform — each post shown with its caption and the objective it was made to achieve."
      />

      <div className="sticky top-0 z-30 border-y border-foreground bg-background/90 backdrop-blur-md">
        <nav
          aria-label="Platforms"
          className="mx-auto flex max-w-content overflow-x-auto px-5 sm:px-8"
        >
          {platforms.map((p, i) => (
            <a
              key={p.id}
              href={`#${p.id}`}
              className="group flex shrink-0 items-center gap-3 border-r border-foreground/15 px-5 py-4 font-mono text-xs tracking-[0.16em] uppercase transition-colors first:pl-0 hover:text-slay sm:px-8"
            >
              <span className="text-slay">0{i + 1}</span>
              {p.data.name}
            </a>
          ))}
        </nav>
      </div>

      <PlatformSection id="tiktok" index={0} dark>
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
          {social.tiktok.posts.map((p, i) => (
            <Reveal key={p.id} delay={i * 100} className={cn(i === 1 && 'lg:mt-16')}>
              <TikTokCard post={p} handle={social.tiktok.handle} />
              <PostMeta post={p} />
            </Reveal>
          ))}
        </div>
      </PlatformSection>

      <PlatformSection id="facebook" index={1}>
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-3">
          {social.facebook.posts.map((p, i) => (
            <Reveal key={p.id} delay={i * 100} className={cn(i === 2 && 'lg:mt-20')}>
              <FacebookCard post={p} />
              <PostMeta post={p} />
            </Reveal>
          ))}
        </div>
      </PlatformSection>

      <PlatformSection id="threads" index={2} dark>
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-3">
          {social.threads.posts.map((p, i) => (
            <Reveal key={p.id} delay={i * 100} className={cn(i === 1 && 'lg:mt-12')}>
              <ThreadsCard post={p} handle={social.threads.handle} />
              <PostMeta post={p} />
            </Reveal>
          ))}
        </div>
      </PlatformSection>
    </>
  )
}

function PlatformSection({
  id,
  index,
  dark,
  children,
}: {
  id: (typeof platforms)[number]['id']
  index: number
  dark?: boolean
  children: React.ReactNode
}) {
  const data = platforms[index].data
  return (
    <section
      id={id}
      className={cn('scroll-mt-16 bg-background py-24 text-foreground sm:py-32', dark && 'dark')}
    >
      <div className="mx-auto max-w-content px-5 sm:px-8">
        <Reveal className="mb-16 grid gap-6 md:grid-cols-12 md:items-end">
          <div className="md:col-span-8">
            <SectionLabel num={`0${index + 1}`} className="mb-6 text-muted-foreground">
              {data.format}
            </SectionLabel>
            <h2 className="font-display text-[clamp(2.25rem,10vw,8rem)] leading-[0.82] font-black tracking-[-0.03em] uppercase">
              {data.name}
              <span className="text-slay">.</span>
            </h2>
          </div>
          <div className="flex flex-col gap-3 md:col-span-4 md:items-end">
            <span className="font-mono text-xs tracking-[0.16em] text-muted-foreground uppercase">
              {data.handle || 'Account handle — to be added'}
            </span>
          </div>
        </Reveal>
        {children}
      </div>
    </section>
  )
}

function PostMeta({ post }: { post: SocialPost }) {
  return (
    <div className="mt-6 space-y-4 text-sm">
      <div className="flex items-center justify-between gap-4">
        <h3 className="font-display text-lg leading-none font-black uppercase">{post.title}</h3>
        {post.link && (
          <a
            href={post.link}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 font-mono text-[10px] tracking-[0.2em] text-slay uppercase"
          >
            View post <ArrowUpRight className="size-3" />
          </a>
        )}
      </div>
      <div>
        <p className="mb-1 font-mono text-[10px] tracking-[0.2em] text-muted-foreground uppercase">
          Caption
        </p>
        <TextSlot value={post.caption} hint="Post caption." />
      </div>
      <div>
        <p className="mb-1 font-mono text-[10px] tracking-[0.2em] text-muted-foreground uppercase">
          Content objective
        </p>
        <TextSlot value={post.objective} hint="What this post set out to achieve." />
      </div>
    </div>
  )
}

/* ---------- Mockups ---------- */

function TikTokCard({ post, handle }: { post: SocialPost; handle: string }) {
  return (
    <div className="group relative mx-auto aspect-[9/16] w-full max-w-[20rem] overflow-hidden rounded-[2rem] border-[6px] border-ink-2 bg-ink shadow-[0_30px_60px_-20px_rgba(0,0,0,0.6)] transition-transform duration-500 hover:-translate-y-2 hover:rotate-[-1deg] motion-reduce:transition-none">
      <div className="absolute inset-0">
        <MediaSlot src={post.media} kind="video" tone="dark" label="TikTok video preview" />
      </div>
      <div className="pointer-events-none absolute inset-x-0 top-0 flex justify-center gap-4 pt-5 font-mono text-[10px] tracking-wider text-white/70">
        <span>Following</span>
        <span className="border-b border-white text-white">For You</span>
      </div>
      <div className="pointer-events-none absolute right-3 bottom-24 flex flex-col items-center gap-5 text-white">
        <span className="size-9 rounded-full border-2 border-white bg-slay" />
        <Heart className="size-6" />
        <MessageCircle className="size-6" />
        <Bookmark className="size-6" />
        <Share2 className="size-6" />
      </div>
      <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent p-4 pt-12 text-white">
        <p className="text-sm font-semibold">{handle || '@handle'}</p>
        <p className="mt-1 line-clamp-2 text-xs text-white/80">
          {post.caption || 'Caption preview appears here'}
        </p>
        <p className="mt-2 flex items-center gap-1.5 text-[10px] text-white/70">
          <Music2 className="size-3" /> Original sound
        </p>
      </div>
    </div>
  )
}

function FacebookCard({ post }: { post: SocialPost }) {
  return (
    <div className="overflow-hidden border border-border bg-card text-card-foreground shadow-[0_20px_50px_-25px_rgba(0,0,0,0.35)] transition-transform duration-500 hover:-translate-y-2 motion-reduce:transition-none">
      <div className="flex items-center gap-3 p-4">
        <span className="size-10 shrink-0 rounded-full bg-ink" />
        <div className="min-w-0 flex-1">
          <p className="text-sm font-semibold">Page name</p>
          <p className="text-xs text-muted-foreground">Date · Public</p>
        </div>
        <span className="font-mono text-lg leading-none text-muted-foreground">···</span>
      </div>
      <p className="px-4 pb-3 text-sm text-muted-foreground">
        {post.caption ? <span className="line-clamp-3 text-foreground">{post.caption}</span> : 'Caption preview appears here'}
      </p>
      <div className="aspect-square">
        <MediaSlot src={post.media} kind="photo" label="Facebook post visual" />
      </div>
      <div className="grid grid-cols-3 border-t border-border text-xs text-muted-foreground">
        {[
          [ThumbsUp, 'Like'],
          [MessageCircle, 'Comment'],
          [Share2, 'Share'],
        ].map(([Icon, label]) => {
          const I = Icon as typeof ThumbsUp
          return (
            <span key={label as string} className="flex items-center justify-center gap-2 py-3">
              <I className="size-4" /> {label as string}
            </span>
          )
        })}
      </div>
    </div>
  )
}

function ThreadsCard({ post, handle }: { post: SocialPost; handle: string }) {
  return (
    <div className="rounded-2xl border border-border bg-card p-5 text-card-foreground transition-transform duration-500 hover:-translate-y-2 motion-reduce:transition-none">
      <div className="flex gap-3">
        <div className="flex flex-col items-center">
          <span className="size-9 shrink-0 rounded-full bg-slay" />
          <span className="mt-2 w-px flex-1 bg-border" />
        </div>
        <div className="min-w-0 flex-1 pb-2">
          <div className="flex items-center justify-between">
            <p className="text-sm font-semibold">{handle || 'handle'}</p>
            <span className="text-xs text-muted-foreground">time</span>
          </div>
          <p className="mt-2 text-[15px] leading-relaxed">
            {post.caption || (
              <span className="text-muted-foreground">
                Thread text preview appears here — the opening line that starts the conversation.
              </span>
            )}
          </p>
          <div className="mt-4 aspect-[4/3] overflow-hidden rounded-xl">
            <MediaSlot src={post.media} kind="photo" tone="dark" label="Optional visual" />
          </div>
          <div className="mt-4 flex gap-5 text-muted-foreground">
            <Heart className="size-5" />
            <MessageCircle className="size-5" />
            <Repeat2 className="size-5" />
            <Send className="size-5" />
          </div>
        </div>
      </div>
    </div>
  )
}
