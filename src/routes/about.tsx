import { createFileRoute } from '@tanstack/react-router'
import { Icon } from '@/components/site/icon'

export const Route = createFileRoute('/about')({
  head: () => ({ meta: [{ title: 'About Us — MEDIA SLAYER × EXMAG' }] }),
  component: AboutPage,
})

function AboutPage() {
  return (
    <>
      <section className="bg-linear-to-br/srgb from-obsidian via-obsidian-surface to-light-on-primary-container text-on-obsidian border-b-4 border-brand-red">
        <div className="max-w-[1280px] mx-auto px-page-margin py-section-sm lg:py-section-lg grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
          <div className="lg:col-span-6 flex flex-col gap-gutter-md">
            <div>
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-obsidian-surface border border-brand-red text-on-obsidian font-label text-label-sm uppercase tracking-wider">
                <span
                  className="w-2 h-2 rounded-full bg-brand-red"
                  aria-hidden="true"
                ></span>
                <span>Universiti Sains Malaysia (USM)</span>
              </span>
            </div>

            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-on-obsidian uppercase text-balance">
              About Us —{' '}
              <span className="text-light-inverse-primary">MEDIA SLAYER</span>
            </h1>

            <p className="font-body italic text-body-lg text-on-obsidian-muted max-w-prose text-pretty">
              MEDIA SLAYER is a team of seven creative individuals specialising
              in digital communication, content development, social media
              strategy, creative production and campaign management.
            </p>
          </div>

          <div className="lg:col-span-6 bg-linear-to-b/srgb from-obsidian-surface to-obsidian border border-dark-outline-variant border-t-4 border-t-brand-red rounded-md p-gutter-xl flex flex-col gap-gutter-md shadow-xl shadow-black/40">
            <span className="font-label text-label-sm text-light-inverse-primary uppercase tracking-wider">
              Who We Are
            </span>
            <p className="font-body italic text-body-lg text-on-obsidian text-pretty">
              We believe effective communication goes beyond creating attractive
              content. It requires research, strategy, creativity and a clear
              understanding of the audience.
            </p>
            <div className="pt-gutter-md border-t border-dark-outline-variant flex flex-wrap gap-gutter-lg">
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-headline text-headline-md text-on-obsidian tabular-nums">
                  7
                </span>
                <span className="font-label text-label-sm text-on-obsidian-muted uppercase tracking-wider">
                  Creative Specialists
                </span>
              </div>
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-headline text-headline-md text-light-inverse-primary tabular-nums">
                  3
                </span>
                <span className="font-label text-label-sm text-on-obsidian-muted uppercase tracking-wider">
                  Active Platforms
                </span>
              </div>
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-headline text-headline-md text-on-obsidian tabular-nums">
                  1
                </span>
                <span className="font-label text-label-sm text-on-obsidian-muted uppercase tracking-wider">
                  B2B Tech Partner (EXMAG)
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-light-surface text-light-on-surface border-b border-light-outline-variant">
        <div className="max-w-[1280px] mx-auto px-page-margin py-section-sm lg:py-section-lg flex flex-col gap-gutter-xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg items-stretch">
            <article className="h-full flex flex-col justify-between bg-linear-to-br/srgb from-light-surface to-light-primary-container/40 border border-light-outline-variant border-l-4 border-l-brand-red rounded-md p-gutter-xl shadow-md hover:shadow-lg transition-shadow duration-state-change">
              <header className="mb-gutter-md flex items-center justify-between">
                <span className="font-label text-label-sm text-light-primary uppercase tracking-wider">
                  Our Mission
                </span>
                <Icon
                  name="target"
                  className="text-light-primary text-title-lg"
                />
              </header>
              <div>
                <p className="font-headline text-headline-md text-light-on-surface text-pretty">
                  To transform ideas into meaningful digital experiences through
                  strategic communication, creative storytelling and innovative
                  content.
                </p>
              </div>
            </article>

            <article className="h-full flex flex-col justify-between bg-linear-to-br/srgb from-obsidian to-obsidian-surface text-on-obsidian border-2 border-brand-red rounded-md p-gutter-xl shadow-xl shadow-brand-red/20">
              <header className="mb-gutter-md flex items-center justify-between">
                <span className="font-label text-label-sm text-light-inverse-primary uppercase tracking-wider">
                  Our Vision
                </span>
                <Icon
                  name="visibility"
                  className="text-light-inverse-primary text-title-lg"
                />
              </header>
              <div>
                <p className="font-headline text-headline-md text-on-obsidian text-pretty">
                  To create impactful digital communication experiences that
                  help brands connect with their audiences and strengthen their
                  digital presence.
                </p>
              </div>
            </article>
          </div>

          <div className="flex flex-col gap-gutter-md pt-gutter-md border-t border-light-outline-variant">
            <span className="font-label text-label-sm text-light-primary uppercase tracking-wider">
              Our Core Values
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-gutter-md items-stretch">
              <div className="bg-linear-to-br/srgb from-light-surface to-light-surface-container-low border-2 border-light-outline-variant hover:border-brand-red transition-all duration-state-change rounded-md px-gutter-sm py-gutter-md flex items-center gap-gutter-sm shadow-xs hover:shadow-md">
                <span className="w-8 h-8 rounded-sm bg-light-primary-container flex items-center justify-center shrink-0">
                  <Icon
                    name="palette"
                    className="text-light-primary text-title-lg"
                  />
                </span>
                <span className="font-title text-title-md text-light-on-surface">
                  Creativity
                </span>
              </div>
              <div className="bg-linear-to-br/srgb from-light-surface to-light-surface-container-low border-2 border-light-outline-variant hover:border-brand-red transition-all duration-state-change rounded-md px-gutter-sm py-gutter-md flex items-center gap-gutter-sm shadow-xs hover:shadow-md">
                <span className="w-8 h-8 rounded-sm bg-light-primary-container flex items-center justify-center shrink-0">
                  <Icon
                    name="psychology"
                    className="text-light-primary text-title-lg"
                  />
                </span>
                <span className="font-title text-title-md text-light-on-surface">
                  Strategic Thinking
                </span>
              </div>
              <div className="bg-linear-to-br/srgb from-light-surface to-light-surface-container-low border-2 border-light-outline-variant hover:border-brand-red transition-all duration-state-change rounded-md px-gutter-sm py-gutter-md flex items-center gap-gutter-sm shadow-xs hover:shadow-md">
                <span className="w-8 h-8 rounded-sm bg-light-primary-container flex items-center justify-center shrink-0">
                  <Icon
                    name="groups"
                    className="text-light-primary text-title-lg"
                  />
                </span>
                <span className="font-title text-title-md text-light-on-surface">
                  Collaboration
                </span>
              </div>
              <div className="bg-linear-to-br/srgb from-light-surface to-light-surface-container-low border-2 border-light-outline-variant hover:border-brand-red transition-all duration-state-change rounded-md px-gutter-sm py-gutter-md flex items-center gap-gutter-sm shadow-xs hover:shadow-md">
                <span className="w-8 h-8 rounded-sm bg-light-primary-container flex items-center justify-center shrink-0">
                  <Icon
                    name="bolt"
                    className="text-light-primary text-title-lg"
                  />
                </span>
                <span className="font-title text-title-md text-light-on-surface">
                  Innovation
                </span>
              </div>
              <div className="bg-linear-to-br/srgb from-light-surface to-light-surface-container-low border-2 border-light-outline-variant hover:border-brand-red transition-all duration-state-change rounded-md px-gutter-sm py-gutter-md flex items-center gap-gutter-sm shadow-xs hover:shadow-md">
                <span className="w-8 h-8 rounded-sm bg-light-primary-container flex items-center justify-center shrink-0">
                  <Icon
                    name="campaign"
                    className="text-light-primary text-title-lg"
                  />
                </span>
                <span className="font-title text-title-md text-light-on-surface">
                  Purposeful Communication
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        id="our-team"
        className="bg-linear-to-b/srgb from-light-surface-container-low via-light-surface to-light-primary-container/25 text-light-on-surface border-b-4 border-brand-red"
      >
        <div className="max-w-[1280px] mx-auto px-page-margin py-section-sm lg:py-section-lg flex flex-col gap-gutter-xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
            <div className="lg:col-span-5 flex flex-col gap-gutter-sm">
              <span className="font-label text-label-sm text-light-primary uppercase tracking-wider">
                Executive Management Structure • 7 Members
              </span>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface uppercase text-balance">
                The people behind MEDIA SLAYER
              </h2>
              <p className="font-body italic text-body-md text-light-on-surface-variant max-w-prose text-pretty">
                Meet the seven Universiti Sains Malaysia digital communication
                specialists leading strategy, creative production, KOL outreach,
                and analytics for EXMAG.
              </p>
              <p className="font-body text-body-md text-light-on-surface max-w-prose text-pretty border-l-4 border-brand-red pl-gutter-md mt-gutter-sm">
                We believe effective communication goes beyond creating
                attractive content. It requires research, strategy, creativity
                and a clear understanding of the audience.
              </p>
            </div>

            <div className="lg:col-span-7">
              <figure className="bg-light-surface border-2 border-obsidian border-t-4 border-t-brand-red rounded-md overflow-hidden shadow-xl">
                <div className="aspect-[4/3] w-full bg-light-surface-container overflow-hidden">
                  <img
                    src="/img/team-group.webp"
                    alt="All seven MEDIA SLAYER team members posing together at Balai Media, Universiti Sains Malaysia"
                    className="w-full h-full object-cover object-center"
                    loading="lazy"
                  />
                </div>
                <figcaption className="px-gutter-lg py-gutter-sm border-t border-light-outline-variant bg-linear-to-r/srgb from-light-surface to-light-primary-container/30 flex items-center justify-between gap-gutter-md">
                  <span className="font-label text-label-sm text-light-on-surface uppercase tracking-wider">
                    MEDIA SLAYER • Balai Media, USM
                  </span>
                  <span className="font-label text-label-sm text-light-primary uppercase tracking-wider">
                    7 Members
                  </span>
                </figcaption>
              </figure>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-8 gap-gutter-lg items-stretch">
            <article className="lg:col-span-2 h-full flex flex-col bg-light-surface border border-light-outline-variant border-t-4 border-t-brand-red hover:border-brand-red transition-all duration-state-change rounded-md overflow-hidden shadow-md hover:shadow-xl">
              <div className="aspect-square bg-light-surface-container border-b border-light-outline-variant overflow-hidden">
                <img
                  src="/img/member-harveen.webp"
                  alt="Harveen Marimuthu, Executive Project Director portrait"
                  className="w-full h-full object-cover object-[50%_20%]"
                  loading="lazy"
                />
              </div>
              <div className="p-gutter-lg flex flex-col gap-gutter-xs flex-1">
                <span className="font-label text-label-sm text-light-primary uppercase tracking-wider">
                  01 • Executive Project Director
                </span>
                <h3 className="font-title text-title-lg text-light-on-surface">
                  Harveen Marimuthu
                </h3>
                <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                  Overall Leadership — oversees client liaison with EXMAG,
                  project milestones, and overall campaign alignment.
                </p>
              </div>
            </article>

            <article className="lg:col-span-2 h-full flex flex-col bg-light-surface border border-light-outline-variant border-t-4 border-t-brand-red hover:border-brand-red transition-all duration-state-change rounded-md overflow-hidden shadow-md hover:shadow-xl">
              <div className="aspect-square bg-light-surface-container border-b border-light-outline-variant overflow-hidden">
                <img
                  src="/img/member-chua-zhe-xu.webp"
                  alt="Chua Zhe Xu, Analytics Lead portrait"
                  className="w-full h-full object-cover object-center scale-[1.65] translate-y-[8%]"
                  loading="lazy"
                />
              </div>
              <div className="p-gutter-lg flex flex-col gap-gutter-xs flex-1">
                <span className="font-label text-label-sm text-light-primary uppercase tracking-wider">
                  02 • Analytics Lead
                </span>
                <h3 className="font-title text-title-lg text-light-on-surface">
                  Chua Zhe Xu
                </h3>
                <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                  Analytics &amp; Performance — tracks follower growth, reach,
                  engagement metrics, and campaign performance insights.
                </p>
              </div>
            </article>

            <article className="lg:col-span-2 h-full flex flex-col bg-light-surface border border-light-outline-variant border-t-4 border-t-brand-red hover:border-brand-red transition-all duration-state-change rounded-md overflow-hidden shadow-md hover:shadow-xl">
              <div className="aspect-square bg-light-surface-container border-b border-light-outline-variant overflow-hidden">
                <img
                  src="/img/member-erdeana.webp"
                  alt="Erdeana Arianie, Chief Content Officer portrait"
                  className="w-full h-full object-cover object-center scale-[1.75] translate-y-[8%]"
                  loading="lazy"
                />
              </div>
              <div className="p-gutter-lg flex flex-col gap-gutter-xs flex-1">
                <span className="font-label text-label-sm text-light-primary uppercase tracking-wider">
                  03 • Chief Content Officer
                </span>
                <h3 className="font-title text-title-lg text-light-on-surface">
                  Erdeana Arianie
                </h3>
                <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                  Content Development — crafts educational copy, B2B LinkedIn
                  narratives, and conversational Threads posts.
                </p>
              </div>
            </article>

            <article className="lg:col-span-2 h-full flex flex-col bg-light-surface border border-light-outline-variant border-t-4 border-t-brand-red hover:border-brand-red transition-all duration-state-change rounded-md overflow-hidden shadow-md hover:shadow-xl">
              <div className="aspect-square bg-light-surface-container border-b border-light-outline-variant overflow-hidden">
                <img
                  src="/img/member-chen-sihan.webp"
                  alt="Chen Sihan, Chief Digital Strategy Officer portrait"
                  className="w-full h-full object-cover object-center"
                  loading="lazy"
                />
              </div>
              <div className="p-gutter-lg flex flex-col gap-gutter-xs flex-1">
                <span className="font-label text-label-sm text-light-primary uppercase tracking-wider">
                  04 • Chief Digital Strategy Officer
                </span>
                <h3 className="font-title text-title-lg text-light-on-surface">
                  Chen Sihan
                </h3>
                <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                  Digital Planning &amp; Strategy — shapes digital communication
                  strategy, platform positioning, and audience growth plans.
                </p>
              </div>
            </article>

            <article className="lg:col-span-2 lg:col-start-2 h-full flex flex-col bg-light-surface border border-light-outline-variant border-t-4 border-t-brand-red hover:border-brand-red transition-all duration-state-change rounded-md overflow-hidden shadow-md hover:shadow-xl">
              <div className="aspect-square bg-light-surface-container border-b border-light-outline-variant overflow-hidden">
                <img
                  src="/img/member-zhang-yujing.webp"
                  alt="Zhang Yujing, Director of Social Media &amp; Brand Engagement portrait"
                  className="w-full h-full object-cover object-center"
                  loading="lazy"
                />
              </div>
              <div className="p-gutter-lg flex flex-col gap-gutter-xs flex-1">
                <span className="font-label text-label-sm text-light-primary uppercase tracking-wider">
                  05 • Director of Social Media &amp; Brand Engagement
                </span>
                <h3 className="font-title text-title-lg text-light-on-surface">
                  Zhang Yujing
                </h3>
                <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                  Social Media Management — manages publishing schedules and
                  audience engagement across Threads, LinkedIn, and Facebook.
                </p>
              </div>
            </article>

            <article className="lg:col-span-2 h-full flex flex-col bg-light-surface border border-light-outline-variant border-t-4 border-t-brand-red hover:border-brand-red transition-all duration-state-change rounded-md overflow-hidden shadow-md hover:shadow-xl">
              <div className="aspect-square bg-light-surface-container border-b border-light-outline-variant overflow-hidden">
                <img
                  src="/img/member-ain-syamimi.webp"
                  alt="Ain Syamimi, Chief Creative Officer portrait"
                  className="w-full h-full object-cover object-center scale-[1.65] translate-y-[10%]"
                  loading="lazy"
                />
              </div>
              <div className="p-gutter-lg flex flex-col gap-gutter-xs flex-1">
                <span className="font-label text-label-sm text-light-primary uppercase tracking-wider">
                  06 • Chief Creative Officer
                </span>
                <h3 className="font-title text-title-lg text-light-on-surface">
                  Ain Syamimi
                </h3>
                <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                  Creative Direction — designs promotional graphics, Facebook
                  educational carousels, and visual campaign assets.
                </p>
              </div>
            </article>

            <article className="lg:col-span-2 h-full flex flex-col bg-light-surface border border-light-outline-variant border-t-4 border-t-brand-red hover:border-brand-red transition-all duration-state-change rounded-md overflow-hidden shadow-md hover:shadow-xl">
              <div className="aspect-square bg-light-surface-container border-b border-light-outline-variant overflow-hidden">
                <img
                  src="/img/member-faris.webp"
                  alt="Faris Iman, Director of Influencer &amp; Strategic Partnership portrait"
                  className="w-full h-full object-cover object-center"
                  loading="lazy"
                />
              </div>
              <div className="p-gutter-lg flex flex-col gap-gutter-xs flex-1">
                <span className="font-label text-label-sm text-light-primary uppercase tracking-wider">
                  07 • Director of Influencer &amp; Strategic Partnership
                </span>
                <h3 className="font-title text-title-lg text-light-on-surface">
                  Faris Iman
                </h3>
                <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                  KOL &amp; Collaboration — coordinates Key Opinion Leader
                  collaborations and brand awareness partnerships.
                </p>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section
        id="our-supervisor"
        className="bg-linear-to-tr/srgb from-obsidian via-obsidian-surface to-light-on-primary-container text-on-obsidian"
      >
        <div className="max-w-[1280px] mx-auto px-page-margin py-section-sm lg:py-section-lg grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-6">
            <div className="aspect-video w-full bg-obsidian-surface border-2 border-brand-red rounded-md overflow-hidden shadow-2xl shadow-brand-red/20">
              <img
                src="/img/supervisor.webp"
                alt="Dr. NurDayana Mohamad Noor with the MEDIA SLAYER team"
                className="w-full h-full object-cover object-center"
                loading="lazy"
              />
            </div>
          </div>

          <div className="lg:col-span-6 flex flex-col gap-gutter-md">
            <span className="font-label text-label-sm text-light-inverse-primary uppercase tracking-wider">
              Our Supervisor
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-obsidian">
              Dr. NurDayana Mohamad Noor
            </h2>
            <p className="font-title text-title-md text-on-obsidian-muted">
              Digital Communications, Universiti Sains Malaysia
            </p>
            <p className="font-body italic text-body-lg text-on-obsidian-muted max-w-prose text-pretty">
              We extend our sincere appreciation to our project supervisor for
              her continuous guidance, strategic feedback, and academic
              mentorship throughout our collaboration with EXMAG.
            </p>
          </div>
        </div>
      </section>
    </>
  )
}
