import { panelClass } from '@/components/Panel'
import type { Architecture, ArchLayer } from '@/content/types'

/**
 * Top-down layer bands with connecting arrows. Deliberately a CSS grid rather than one
 * large SVG: the layers have to reflow and stay readable at 360px, and the text has to be
 * real text (selectable, translatable, searchable) instead of glyphs locked inside a graphic.
 * The only SVG here is the connector arrow, which is decorative.
 */

/**
 * Highlighted band. Panel's shadow with --color-accent substituted into the ring
 * slot — the same swap Panel's hover state makes — so the top highlight still
 * paints above the accent edge. Layering an accent ring in front of var(--panel)
 * instead would occlude that highlight.
 * Literal by necessity: Tailwind scans source text (see Panel.tsx).
 */
const highlightedBandClass =
  'rounded-[var(--radius)] bg-surface [box-shadow:inset_0_1px_0_0_rgb(255_255_255/0.07),inset_0_0_0_1px_var(--color-accent),0_1px_2px_rgb(0_0_0/0.4),0_12px_32px_-12px_rgb(0_0_0/0.6)]'

function Connector() {
  return (
    <div aria-hidden="true" className="flex justify-center py-1 text-faint">
      <svg width="12" height="26" viewBox="0 0 12 26" fill="none" focusable="false">
        <path d="M6 0v19" stroke="currentColor" strokeWidth="1" />
        <path
          d="M1.75 15.5 6 20.5l4.25-5"
          stroke="currentColor"
          strokeWidth="1"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  )
}

function Band({ layer, index }: { layer: ArchLayer; index: number }) {
  const highlighted = layer.highlight === true

  return (
    <div className={`p-4 sm:p-5 ${highlighted ? highlightedBandClass : panelClass}`}>
      <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
        <span
          className={`font-mono text-xs tabular-nums ${highlighted ? 'text-accent' : 'text-faint'}`}
        >
          {String(index + 1).padStart(2, '0')}
        </span>
        <p className="text-sm font-medium text-fg sm:text-base">{layer.title}</p>
        {layer.subtitle ? (
          <p className="font-mono text-xs text-muted">{layer.subtitle}</p>
        ) : null}
      </div>

      {layer.items.length > 0 ? (
        <ul role="list" className="mt-3 grid gap-x-8 gap-y-2 sm:grid-cols-2">
          {layer.items.map((item) => (
            <li
              key={item}
              role="listitem"
              className="flex gap-2.5 text-xs leading-relaxed text-muted sm:text-sm"
            >
              <span
                aria-hidden="true"
                className={`mt-[0.75em] h-px w-2.5 shrink-0 ${
                  highlighted ? 'bg-accent' : 'bg-border'
                }`}
              />
              <span className="break-words">{item}</span>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  )
}

export default function ArchDiagram({
  architecture,
  className,
}: {
  architecture: Architecture
  className?: string
}) {
  const { summary, layers } = architecture

  return (
    <figure className={className}>
      <figcaption className="max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
        {summary}
      </figcaption>

      {/* Safety net: however wide a band's content gets, the page body never scrolls sideways. */}
      <div className="mt-6 overflow-x-auto">
        <ol role="list" className="list-none p-0">
          {layers.map((layer, index) => (
            <li key={layer.title}>
              <Band layer={layer} index={index} />
              {index < layers.length - 1 ? <Connector /> : null}
            </li>
          ))}
        </ol>
      </div>
    </figure>
  )
}
