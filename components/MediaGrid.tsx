import Image from 'next/image'
import FilmPlayer from '@/components/FilmPlayer'
import LiteYouTube from '@/components/LiteYouTube'
import { panelFrameClass, panelFrameInnerClass } from '@/components/Panel'
import type { MediaItem } from '@/content/types'

/**
 * Project media: recordings first, then screenshots.
 *
 * Videos use native controls and never autoplay. The samples carry voiceover, so
 * they need sound. Each one is stored in several sizes and the player picks the one
 * that suits the screen and the line (filmSource.ts). Screenshots use object-contain so a UI is never cropped, and each
 * one links to the full-size file because the grid shows them small.
 */

type Aspect = 'landscape' | 'portrait' | 'square'

function cx(...parts: (string | undefined | false)[]): string {
  return parts.filter(Boolean).join(' ')
}

function aspectClass(aspect?: Aspect) {
  if (aspect === 'portrait') return 'aspect-[9/19]'
  if (aspect === 'square') return 'aspect-square'
  return 'aspect-video'
}

/** An item with no file behind it is skipped, never rendered as a broken embed. */
function hasSource(item: MediaItem): boolean {
  if (item.todo === true) return false
  return item.kind === 'youtube' ? item.id.trim() !== '' : item.src.trim() !== ''
}

/** Phone-shaped media given a full grid column renders far taller than a handset. */
const PORTRAIT_CAP = 'mx-auto w-full max-w-[280px]'

/** The cap goes on the figure, not the frame, so the caption lines up under the media. */
function figureClass(item: MediaItem): string {
  const portrait = item.kind !== 'youtube' && item.aspect === 'portrait'
  return portrait ? `my-0 ${PORTRAIT_CAP}` : 'm-0'
}

const CAPTION = 'mt-3 text-sm leading-relaxed text-muted'

export default function MediaGrid({
  items,
  className,
}: {
  items: MediaItem[]
  className?: string
}) {
  const real = items.filter(hasSource)
  if (real.length === 0) return null

  const recordings = real.filter((item) => item.kind !== 'image')
  const stills = real.filter((item) => item.kind === 'image')

  return (
    <div className={cx('space-y-10 sm:space-y-12', className)}>
      {recordings.length > 0 ? (
        <ul
          role="list"
          className={cx('grid items-start gap-6 sm:gap-8', recordings.length > 1 && 'md:grid-cols-2')}
        >
          {recordings.map((item, index) => (
            <li key={`recording-${index}`}>
              <figure className={figureClass(item)}>
                {item.kind === 'youtube' ? (
                  <LiteYouTube id={item.id} title={item.title} />
                ) : item.kind === 'video' ? (
                  <div className={panelFrameClass}>
                    <FilmPlayer
                      name={item.src.replace(/\.mp4$/, '')}
                      poster={item.poster}
                      label={item.alt}
                      className={cx(
                        'block w-full rounded-[calc(var(--radius)-1px)] bg-black object-contain',
                        aspectClass(item.aspect),
                      )}
                    />
                  </div>
                ) : null}
                {item.caption ? <figcaption className={CAPTION}>{item.caption}</figcaption> : null}
              </figure>
            </li>
          ))}
        </ul>
      ) : null}

      {stills.length > 0 ? (
        <ul
          role="list"
          className={cx('grid gap-6 sm:gap-8', stills.length > 1 && 'md:grid-cols-2 lg:grid-cols-3')}
        >
          {stills.map((item, index) =>
            item.kind === 'image' ? (
              <li key={`still-${index}`}>
                <figure className={figureClass(item)}>
                  <a
                    href={item.src}
                    target="_blank"
                    rel="noopener"
                    aria-label={`${item.alt} (opens full size)`}
                    className={cx(
                      panelFrameClass,
                      'block transition-[translate] duration-200 ease-[var(--ease)] hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:hover:translate-y-0',
                    )}
                  >
                    <span className={cx(panelFrameInnerClass, 'block', aspectClass(item.aspect))}>
                      <Image
                        src={item.src}
                        alt={item.alt}
                        fill
                        sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                        className="object-contain"
                      />
                    </span>
                  </a>
                  {item.caption ? <figcaption className={CAPTION}>{item.caption}</figcaption> : null}
                </figure>
              </li>
            ) : null,
          )}
        </ul>
      ) : null}
    </div>
  )
}
