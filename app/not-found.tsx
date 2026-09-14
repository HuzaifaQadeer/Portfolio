import type { Metadata } from 'next'
import Link from 'next/link'

import Icon from '@/components/Icon'
import { panelClass } from '@/components/Panel'

export const metadata: Metadata = {
  title: 'Page not found',
  robots: { index: false, follow: false },
}

/**
 * The 404 was the one route no redesign agent owned, so it kept the old visual
 * voice: mono-uppercase buttons, a flat 1px border instead of the --panel ring,
 * and an accent that only appeared on hover. All three are corrected here.
 *
 * The eyebrow is accent at rest, which is this page's single accent mark
 * besides the one filled CTA. The page sets no background, so the fixed
 * .bg-layer grid and glow show through as they do on the hero.
 */
export default function NotFound() {
  return (
    <div className="mx-auto w-full max-w-3xl px-5 py-24 sm:px-6 sm:py-32">
      <p className="font-mono text-xs leading-none font-medium tracking-[0.08em] text-accent uppercase">
        Error 404
      </p>

      <h1 className="mt-4 text-[clamp(2.25rem,6vw,3.75rem)] leading-[1.05] font-semibold tracking-[-0.02em] text-fg">
        This page doesn&rsquo;t exist.
      </h1>

      {/*
        --color-muted, not --color-faint: this sits high in the viewport, inside
        the lit region of the background glow, where faint measures 3.8:1.
      */}
      <p className="mt-5 max-w-2xl text-[1.125rem] leading-[1.5] text-muted">
        The link may be out of date, or the page may have moved.
      </p>

      <div className="mt-10 flex flex-wrap items-center gap-4">
        {/* The one filled accent area on this page. Dark text on accent, and
            no bloom — the glow belongs to the home hero alone. */}
        <Link
          href="/"
          className="group inline-flex min-h-11 items-center gap-2 rounded-[var(--radius)] bg-accent px-5 py-2.5 text-[0.9375rem] font-medium text-bg transition-[translate,opacity] duration-200 ease-[var(--ease)] hover:-translate-y-px hover:opacity-95 motion-reduce:transition-none motion-reduce:hover:translate-y-0"
        >
          Back to home
          <Icon
            name="arrow-right"
            className="size-4 transition-transform duration-200 ease-[var(--ease)] group-hover:translate-x-0.5 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0"
          />
        </Link>

        <Link
          href="/#projects"
          className={`inline-flex min-h-11 items-center gap-2 px-5 py-2.5 text-[0.9375rem] text-muted transition-[color,background-color] duration-200 ease-[var(--ease)] hover:bg-surface-2 hover:text-fg motion-reduce:transition-none ${panelClass}`}
        >
          <Icon name="layers" className="size-4" />
          All work
        </Link>
      </div>
    </div>
  )
}
