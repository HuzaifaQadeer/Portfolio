import type { Metric } from '@/content/types'

type MetricStripProps = {
  metrics: Metric[]
  className?: string
}

function cx(...parts: (string | undefined | false)[]): string {
  return parts.filter(Boolean).join(' ')
}

/**
 * Measured figures, and the shape of the ones still missing.
 *
 * Two rules do the work here.
 *
 * 1. If nothing has been measured yet, the component renders nothing. Five of the
 *    six projects have an all-placeholder metrics array, and a full-width wall of
 *    TODO directly under the intro was taking the most valuable strip on the page
 *    to say nothing. A project with no numbers should simply have no numbers block.
 *
 * 2. Size follows weight, not source order. A strip of several counts is a spec
 *    row and is set at the data tier; the large treatment is held back for a strip
 *    carrying a single measured figure, where that one number is the point. This
 *    keeps a use-case count from becoming the biggest numeral on the site.
 *
 * A metric with `todo: true` still renders — as a dashed, obviously unfilled slot
 * carrying the literal placeholder text, so the gap reads as a checklist item and
 * never as data.
 */
export default function MetricStrip({ metrics, className }: MetricStripProps) {
  const measured = metrics.filter((metric) => metric.todo !== true)
  if (measured.length === 0) return null

  const featured = measured.length === 1

  return (
    <dl
      className={cx(
        'grid grid-cols-[repeat(auto-fit,minmax(9rem,1fr))] gap-x-8 gap-y-6',
        'rounded-[var(--radius)] bg-surface p-5 shadow-[var(--panel)] sm:p-6',
        className,
      )}
    >
      {metrics.map((metric) => (
        // flex-col-reverse: the figure reads first, the label sits under it, while
        // the DOM keeps the <dt> before its <dd> as a description list requires.
        <div key={metric.label} className="flex flex-col-reverse justify-end gap-2">
          <dt className="text-sm leading-snug text-muted">{metric.label}</dt>
          <dd>
            {metric.todo ? (
              <span className="flex min-h-10 items-center rounded-[calc(var(--radius)-2px)] border border-dashed border-dim px-3 py-2 font-mono text-[0.8125rem] leading-snug text-faint">
                {metric.value}
              </span>
            ) : (
              <span
                className={cx(
                  'block font-mono leading-none tracking-tight text-fg tabular-nums',
                  featured ? 'text-[1.75rem] sm:text-[2rem]' : 'text-xl sm:text-2xl',
                )}
              >
                {metric.value}
              </span>
            )}
          </dd>
        </div>
      ))}
    </dl>
  )
}
