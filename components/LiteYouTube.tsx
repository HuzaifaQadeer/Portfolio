'use client'

import Image from 'next/image'
import { useState } from 'react'
import { panelFrameClass, panelFrameInnerClass } from '@/components/Panel'
import { isPlaceholder } from '@/content/placeholder'

/**
 * A facade. First paint is the poster frame plus a play button and nothing else —
 * the iframe (and every script YouTube ships with it) is only created once the
 * viewer asks for it.
 */

const IFRAME_ALLOW =
  'accelerometer; autoplay; clipboard-write; encrypted-media; picture-in-picture'

function cx(...parts: (string | undefined | false)[]): string {
  return parts.filter(Boolean).join(' ')
}

export default function LiteYouTube({
  id,
  title,
  className,
}: {
  id: string
  title: string
  className?: string
}) {
  const [activated, setActivated] = useState(false)
  const [posterFailed, setPosterFailed] = useState(false)

  const videoId = id.trim()
  // The panel edge is the 1px gutter, the child does the clipping — so neither
  // the poster nor the iframe ever paints over --panel's inset highlights.
  const outer = cx(panelFrameClass, className)
  const inner = cx(panelFrameInnerClass, 'aspect-video')

  // No id supplied yet: name what belongs here instead of embedding a dead
  // player. Matches MediaGrid's PendingSlot, so every unfilled slot on a
  // project page reads as the same kind of empty.
  if (videoId === '' || isPlaceholder(videoId)) {
    return (
      <div
        className={cx(
          'flex aspect-video w-full flex-col justify-between gap-3 rounded-[var(--radius)] border border-dashed border-dim bg-surface p-4 shadow-[var(--panel)]',
          className,
        )}
      >
        <div className="flex items-baseline justify-between gap-3">
          <span className="font-mono text-xs uppercase tracking-[0.08em] text-faint">
            youtube
          </span>
          <span className="font-mono text-[0.8125rem] text-faint">not added</span>
        </div>
        <p className="text-sm leading-snug text-muted">{title}</p>
      </div>
    )
  }

  if (activated) {
    return (
      <div className={outer}>
        <div className={inner}>
          <iframe
            className="absolute inset-0 h-full w-full"
            src={`https://www.youtube-nocookie.com/embed/${encodeURIComponent(videoId)}?autoplay=1&rel=0`}
            title={title}
            allow={IFRAME_ALLOW}
            allowFullScreen
          />
        </div>
      </div>
    )
  }

  return (
    <button
      type="button"
      onClick={() => setActivated(true)}
      aria-label={`Play video: ${title}`}
      className={cx(outer, 'group block')}
    >
      {/* A <button> may only contain phrasing content, so the clipping child is
          a display:block <span> rather than the <div> MediaGrid can use. */}
      <span className={cx(inner, 'block')}>
        {!posterFailed && (
          <Image
            src={`https://i.ytimg.com/vi/${encodeURIComponent(videoId)}/hqdefault.jpg`}
            alt=""
            fill
            sizes="(min-width: 768px) 50vw, 100vw"
            className="object-cover"
            onError={() => setPosterFailed(true)}
          />
        )}

        <span
          aria-hidden="true"
          className="absolute inset-0 bg-bg/40 transition-colors duration-200 group-hover:bg-bg/20"
        />

        <span aria-hidden="true" className="absolute inset-0 flex items-center justify-center">
          <span className="flex h-14 w-14 items-center justify-center rounded-full border border-border bg-bg/80 transition-colors duration-200 group-hover:border-accent">
            <svg viewBox="0 0 24 24" className="h-5 w-5 translate-x-px fill-current text-fg">
              <path d="M8 5v14l11-7z" />
            </svg>
          </span>
        </span>
      </span>
    </button>
  )
}
