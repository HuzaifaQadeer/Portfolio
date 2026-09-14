type SectionTier = 'a' | 'b' | 'c'

type SectionHeadingProps = {
  eyebrow?: string
  title: string
  description?: string
  id?: string
  /**
   * Section weight. Only affects the trailing hairline inside the heading —
   * the section's own padding, band colour and full-bleed rule live on the
   * <section> element; use `sectionTierClass` there so the two stay in sync.
   */
  tier?: SectionTier
  /**
   * 1-based position of this section in the page. Rendered as an accent
   * '01.' counter. Explicit rather than a CSS counter: it is server-rendered
   * text, it survives a section being moved behind a conditional, and it does
   * not depend on any ancestor remembering to seed `counter-reset`.
   * Omit it and no counter is drawn.
   */
  index?: number
  className?: string
}

/**
 * Section chrome for the <section> element itself, keyed by the same tier the
 * heading uses. Three weights, so six sections cannot all read as equals.
 *   a — Work, System map: strong full-bleed rule, raised band, most air
 *   b — Stack, Background: soft full-bleed rule, page ground
 *   c — Contact: no rule, raised band, least air
 * Put the vertical padding from here on the <section>; the inner container
 * should then carry horizontal padding only.
 */
/*
  Backgrounds are translucent on purpose. The grid and the accent light live on
  a single fixed layer behind the whole document (.bg-layer), so an opaque
  section background would cover it and the grid would only ever be visible in
  the hero. Tier A and C sit as raised bands the grid still reads through; tier
  B paints nothing at all.
*/
export const sectionTierClass: Record<SectionTier, string> = {
  a: 'rule-top rule-top--strong bg-bg-raised/75 py-28 sm:py-36',
  b: 'rule-top py-20 sm:py-24',
  c: 'bg-bg-raised/75 py-16',
}

/** Trailing hairline weight, matched to the section's own full-bleed rule. */
const hairlineClass: Record<SectionTier, string> = {
  a: 'bg-border',
  b: 'bg-line',
  c: 'bg-line',
}

/**
 * Section header: accent counter + eyebrow on a rule that runs to the edge of
 * the content column, then the h2 and an optional lead paragraph.
 *
 * `id` lands on the <h2> so it can be linked to directly and used as an
 * aria-labelledby target; put the section's own landmark id on the <section>.
 */
export default function SectionHeading({
  eyebrow,
  title,
  description,
  id,
  tier = 'b',
  index,
  className,
}: SectionHeadingProps) {
  const counter = typeof index === 'number' ? `${String(index).padStart(2, '0')}.` : null
  const hasSpine = counter !== null || Boolean(eyebrow)

  return (
    <header className={className ? `w-full ${className}` : 'w-full'}>
      {hasSpine ? (
        <div className="flex items-center gap-3">
          {counter ? (
            /* Decorative orientation cue; the heading text already names the section. */
            <span
              aria-hidden="true"
              className="font-mono text-xs leading-none font-medium tabular-nums text-accent"
            >
              {counter}
            </span>
          ) : null}
          {eyebrow ? (
            <span className="font-mono text-xs leading-none font-medium tracking-[0.08em] uppercase text-accent">
              {eyebrow}
            </span>
          ) : null}
          <span
            aria-hidden="true"
            className={`h-px min-w-[1.5rem] flex-1 ${hairlineClass[tier]}`}
          />
        </div>
      ) : null}

      <div className={hasSpine ? 'mt-4 max-w-2xl' : 'max-w-2xl'}>
        <h2
          id={id}
          className="text-[clamp(1.5rem,3vw,2rem)] leading-[1.15] font-semibold tracking-[-0.01em] text-balance text-fg"
        >
          {title}
        </h2>
        {description ? (
          <p className="mt-4 text-[1.125rem] leading-[1.5] text-muted">{description}</p>
        ) : null}
      </div>
    </header>
  )
}
