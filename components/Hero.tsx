import Image from 'next/image'
import Icon, { type IconName } from '@/components/Icon'
import { isPlaceholder } from '@/content/placeholder'
import type { Profile } from '@/content/types'

/**
 * Above the fold. Fully server-rendered and unanimated: the h1 and the
 * positioning sentence are in the HTML on first paint, not one observer
 * callback later, and nothing here is wrapped in <Reveal>.
 *
 * The section sets NO background of its own. It is transparent so the fixed
 * .bg-layer (grid + accent glow, app/globals.css) shows through — an opaque
 * band here would hide the entire depth layer.
 */

/**
 * The one filled accent area above the fold, and the only element on the site
 * that glows. Dark text on accent, never accent text on accent.
 */
const primaryCtaClass =
  'group inline-flex min-h-11 items-center gap-2 rounded-[var(--radius)] bg-accent px-5 py-2.5 text-[0.9375rem] font-medium text-bg [box-shadow:0_0_4px_rgb(255_106_61/0.18),0_1px_14px_rgb(255_106_61/0.22),0_3px_32px_rgb(255_106_61/0.28)] transition-[translate,opacity] duration-200 ease-[var(--ease)] hover:-translate-y-px hover:opacity-95 motion-reduce:transition-none motion-reduce:hover:translate-y-0'

/** CV download: the outline twin of the primary CTA, so the hero keeps one filled button. */
export function DownloadCvLink({ href }: { href: string }) {
  return (
    <a
      href={href}
      download
      className="inline-flex min-h-11 items-center gap-2 rounded-[var(--radius)] bg-surface px-5 py-2.5 text-[0.9375rem] font-medium text-fg [box-shadow:var(--panel)] transition-[translate,box-shadow] duration-200 ease-[var(--ease)] hover:-translate-y-px hover:[box-shadow:inset_0_1px_0_0_rgb(255_255_255/0.07),inset_0_0_0_1px_var(--color-accent-line),0_1px_2px_rgb(0_0_0/0.4),0_12px_32px_-12px_rgb(0_0_0/0.6)] motion-reduce:transition-none motion-reduce:hover:translate-y-0"
    >
      <Icon name="download" className="size-4" />
      Download CV
    </a>
  )
}

export default function Hero({ profile }: { profile: Profile }) {
  return (
    <section className="relative">
      {/*
        First in the DOM on purpose. Both this and the content block are
        positioned with `z-index: auto`, so paint order is source order — the
        band cannot draw over the buttons where the two overlap, and no negative
        z-index (which would escape this section and land behind .bg-layer) is
        needed to keep it behind.
      */}
      <HorizonBand />

      <div className="relative mx-auto w-full max-w-5xl px-5 pt-14 pb-32 sm:px-6 sm:pt-20 sm:pb-40">
        <div className="grid items-center gap-12 lg:grid-cols-[1fr_auto] lg:gap-16">
          <div>
            <p className="font-mono text-xs leading-none font-medium tracking-[0.08em] text-faint uppercase">
              Hello, I&rsquo;m
            </p>

            <h1 className="mt-4 text-[clamp(2.25rem,6vw,3.75rem)] leading-[1.05] font-semibold tracking-[-0.02em] text-fg">
              {profile.name}
            </h1>

            {/* His title, at rest in the accent. The one place a heading-scale
                line is allowed to carry colour. */}
            <p className="mt-2 text-[clamp(1.5rem,4vw,2.25rem)] leading-[1.15] font-semibold tracking-[-0.01em] text-accent">
              {profile.headline}
            </p>

            <p className="mt-6 max-w-xl text-[1.125rem] leading-[1.5] text-muted">
              {profile.currently}
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a href={`mailto:${profile.email}`} className={primaryCtaClass}>
                Contact me
                <Icon
                  name="arrow-right"
                  className="size-4 transition-transform duration-200 ease-[var(--ease)] group-hover:translate-x-0.5 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0"
                />
              </a>
              {profile.cv ? <DownloadCvLink href={profile.cv} /> : null}
            </div>

            <SocialRow profile={profile} />
          </div>

          <Portrait profile={profile} />
        </div>
      </div>
    </section>
  )
}

const heroSocialIcon: Record<string, IconName | undefined> = {
  GitHub: 'github',
  LinkedIn: 'linkedin',
  YouTube: 'youtube',
}

/**
 * Compact icon-only chips. An unsupplied URL renders as a dashed chip and is
 * never wrapped in an anchor, so a dead link cannot read as a real one; the
 * label still reaches assistive tech through the title attribute equivalent.
 */
function SocialRow({ profile }: { profile: Profile }) {
  const links = profile.social.filter((link) => heroSocialIcon[link.label])
  if (links.length === 0) return null

  return (
    <ul role="list" className="mt-8 flex flex-wrap gap-2.5">
      {links.map((link) => {
        const icon = heroSocialIcon[link.label]
        if (!icon) return null
        const pending = link.todo || isPlaceholder(link.href)

        return (
          <li key={link.label}>
            {pending ? (
              <span className="inline-flex size-10 items-center justify-center rounded-[var(--radius)] border border-dashed border-border text-dim">
                <Icon name={icon} className="size-4" label={`${link.label} — not added yet`} />
              </span>
            ) : (
              <a
                href={link.href}
                className="inline-flex size-10 items-center justify-center rounded-[var(--radius)] bg-surface text-muted [box-shadow:var(--panel)] transition-colors duration-200 ease-[var(--ease)] hover:text-accent"
              >
                <Icon name={icon} className="size-4" label={link.label} />
              </a>
            )}
          </li>
        )
      })}
    </ul>
  )
}

/**
 * The portrait. An accent disc sits behind the frame — the same light source
 * the background grid is lit by, resolved into a shape.
 */
function Portrait({ profile }: { profile: Profile }) {
  return (
    <div className="relative mx-auto w-full max-w-[300px] lg:mx-0 lg:w-[300px]">
      <div
        aria-hidden="true"
        className="absolute inset-x-4 bottom-0 top-10 rounded-full bg-accent/25 blur-2xl"
      />

      {profile.photo ? (
        <div className="relative aspect-square overflow-hidden rounded-full bg-surface [box-shadow:var(--panel)]">
          <Image
            src={profile.photo}
            alt={profile.name}
            fill
            sizes="300px"
            priority
            className="object-cover"
          />
        </div>
      ) : null}
    </div>
  )
}

/**
 * The floor.
 *
 * The fixed background layer is a flat grid — it reads as a wall. This is one
 * plane turned away from the viewer: a fan of lines converging on a vanishing
 * point directly above the hero's centre, crossed by horizontal rules whose
 * spacing contracts by 0.72x per step toward the horizon.
 *
 * Real SVG geometry rather than a CSS `perspective() rotateX()` plane, so the
 * browser antialiases the lines itself and there is no sub-pixel shimmer at
 * fractional device pixel ratios. It is static: nothing here animates, and it
 * makes no network request.
 */
function HorizonBand() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 bottom-0 h-[180px] sm:h-[240px]"
      style={{
        WebkitMaskImage: 'linear-gradient(to top, #000, transparent)',
        maskImage: 'linear-gradient(to top, #000, transparent)',
      }}
    >
      <svg
        viewBox="0 0 1200 260"
        preserveAspectRatio="none"
        focusable="false"
        className="h-full w-full"
        stroke="rgb(255 255 255 / .06)"
        strokeWidth="1"
        fill="none"
      >
        {/* Fan: every line starts at the vanishing point (600, 0). */}
        <line x1="600" y1="0" x2="-350" y2="260" vectorEffect="non-scaling-stroke" />
        <line x1="600" y1="0" x2="-80" y2="260" vectorEffect="non-scaling-stroke" />
        <line x1="600" y1="0" x2="130" y2="260" vectorEffect="non-scaling-stroke" />
        <line x1="600" y1="0" x2="300" y2="260" vectorEffect="non-scaling-stroke" />
        <line x1="600" y1="0" x2="440" y2="260" vectorEffect="non-scaling-stroke" />
        <line x1="600" y1="0" x2="555" y2="260" vectorEffect="non-scaling-stroke" />
        <line x1="600" y1="0" x2="600" y2="260" vectorEffect="non-scaling-stroke" />
        <line x1="600" y1="0" x2="645" y2="260" vectorEffect="non-scaling-stroke" />
        <line x1="600" y1="0" x2="760" y2="260" vectorEffect="non-scaling-stroke" />
        <line x1="600" y1="0" x2="900" y2="260" vectorEffect="non-scaling-stroke" />
        <line x1="600" y1="0" x2="1070" y2="260" vectorEffect="non-scaling-stroke" />
        <line x1="600" y1="0" x2="1280" y2="260" vectorEffect="non-scaling-stroke" />
        <line x1="600" y1="0" x2="1550" y2="260" vectorEffect="non-scaling-stroke" />

        {/* Rules, gaps contracting 0.72x per step upward: 71, 51, 37, 26, 19, 14, 10. */}
        <line x1="0" y1="259" x2="1200" y2="259" vectorEffect="non-scaling-stroke" />
        <line x1="0" y1="188" x2="1200" y2="188" vectorEffect="non-scaling-stroke" />
        <line x1="0" y1="137" x2="1200" y2="137" vectorEffect="non-scaling-stroke" />
        <line x1="0" y1="100" x2="1200" y2="100" vectorEffect="non-scaling-stroke" />
        <line x1="0" y1="74" x2="1200" y2="74" vectorEffect="non-scaling-stroke" />
        <line x1="0" y1="55" x2="1200" y2="55" vectorEffect="non-scaling-stroke" />
        <line x1="0" y1="41" x2="1200" y2="41" vectorEffect="non-scaling-stroke" />
        <line x1="0" y1="31" x2="1200" y2="31" vectorEffect="non-scaling-stroke" />
      </svg>
    </div>
  )
}
