import Link from 'next/link'
import { isPlaceholder } from '@/content/placeholder'
import { profile } from '@/content/profile'

/**
 * Wordmark and a copyright line. Nothing else.
 *
 * What used to be here and is gone on purpose: the contact address and the
 * social list, which repeated the contact section a couple of hundred pixels
 * further down and printed an unfilled placeholder URL as if it were a link.
 * Those live in the contact section only. The "built with / deployed on"
 * colophon is gone too — the site does not advertise its stack or its host.
 */
export default function SiteFooter() {
  const namePending = isPlaceholder(profile.name)
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex w-full max-w-5xl flex-wrap items-center justify-between gap-x-6 gap-y-3 px-4 py-10 sm:px-6">
        <Link
          href="/"
          className="group inline-flex min-h-10 min-w-0 items-center"
        >
          <span
            className={
              namePending
                ? 'truncate border-b border-dashed border-border text-sm font-semibold text-muted transition-colors group-hover:text-fg'
                : 'truncate text-sm font-semibold tracking-[-0.01em] text-fg transition-colors group-hover:text-accent'
            }
          >
            {profile.name}
          </span>
        </Link>

        <p className="font-mono text-[0.8125rem] tabular-nums text-faint">
          &copy; {year} {profile.name}
        </p>
      </div>
    </footer>
  )
}
