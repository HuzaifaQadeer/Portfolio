export type PanelEmphasis = 'grid' | 'default' | 'featured'

type PanelElement = 'div' | 'article' | 'aside' | 'figure' | 'li' | 'section'

/**
 * Resting card surface. The edge is the --panel shadow ring, not a border:
 * the top inset highlight plus the two drop shadows read as a light source
 * above the page, which a flat 1px rule cannot do.
 *
 * Written as an arbitrary *property* (`[box-shadow:…]`) rather than the
 * `shadow-[…]` utility so Tailwind never has to guess whether `var(--panel)`
 * is a shadow or a shadow colour.
 */
export const panelClass = 'rounded-[var(--radius)] bg-surface [box-shadow:var(--panel)]'

/**
 * Media frame. Here the panel edge is a 1px gutter rather than a border: the
 * media sits inside it on its own slightly smaller radius, so the inset
 * highlight that draws the panel edge is never painted over by an image, a
 * poster frame or an iframe that fills its box.
 *
 * The two go together — `panelFrameClass` on the wrapper, `panelFrameInnerClass`
 * on the child that clips the media. The child sets its own aspect ratio.
 */
export const panelFrameClass = 'rounded-[var(--radius)] bg-surface p-px [box-shadow:var(--panel)]'
export const panelFrameInnerClass =
  'relative w-full overflow-hidden rounded-[calc(var(--radius)-1px)]'

/**
 * Hover/lift behaviour. Properties are enumerated, never `transition: all`.
 * On hover the white inset ring is replaced by --color-accent-line and a hard,
 * zero-blur accent offset is added at --panel-offset (see panelEmphasisClass).
 *
 * These strings must stay literal in the source — Tailwind scans text, so a
 * class name assembled from a template literal would never be generated.
 */
export const panelInteractiveClass =
  'transition-[translate,box-shadow,background-color] duration-200 ease-[var(--ease)] hover:-translate-y-0.5 hover:bg-surface-2 hover:[box-shadow:inset_0_1px_0_0_rgb(255_255_255/0.07),inset_0_0_0_1px_var(--color-accent-line),0_1px_2px_rgb(0_0_0/0.4),0_12px_32px_-12px_rgb(0_0_0/0.6),var(--panel-offset,3px)_var(--panel-offset,3px)_0_0_var(--color-accent)] motion-reduce:transition-none motion-reduce:hover:translate-y-0'

/**
 * Offset of the hard accent shadow. 2px on grid cards so it cannot reach the
 * neighbouring tile, 4px on a featured tile, 3px otherwise.
 */
export const panelEmphasisClass: Record<PanelEmphasis, string> = {
  grid: '[--panel-offset:2px]',
  default: '[--panel-offset:3px]',
  featured: '[--panel-offset:4px]',
}

/**
 * The shared class string, for roots that cannot be a <Panel> — a card whose
 * outermost element is a next/link <Link>, for example.
 * Pass `relative` yourself if you also render <PanelTicks />.
 */
export function panelClasses({
  interactive = false,
  emphasis = 'default',
}: {
  interactive?: boolean
  emphasis?: PanelEmphasis
} = {}) {
  return interactive
    ? `${panelClass} ${panelEmphasisClass[emphasis]} ${panelInteractiveClass}`
    : panelClass
}

/**
 * Four 8px L-shaped corner rules. Texture, not information — project cards
 * only, and never more than two levels of this across the site.
 * Requires a positioned ancestor (`relative`).
 */
export function PanelTicks() {
  return (
    <span aria-hidden="true" className="pointer-events-none">
      <span className="absolute top-2 left-2 size-2 border-t border-l border-dim" />
      <span className="absolute top-2 right-2 size-2 border-t border-r border-dim" />
      <span className="absolute bottom-2 left-2 size-2 border-b border-l border-dim" />
      <span className="absolute right-2 bottom-2 size-2 border-r border-b border-dim" />
    </span>
  )
}

type PanelProps = React.HTMLAttributes<HTMLElement> & {
  as?: PanelElement
  /** Draw the four corner ticks. Project cards only. */
  ticks?: boolean
  /** Enable the hover lift. Leave off for static panels. */
  interactive?: boolean
  emphasis?: PanelEmphasis
}

export default function Panel({
  as = 'div',
  ticks = false,
  interactive = false,
  emphasis = 'default',
  className,
  children,
  ...rest
}: PanelProps) {
  const Component: React.ElementType = as
  const classes = [
    ticks ? 'relative' : null,
    panelClasses({ interactive, emphasis }),
    className,
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <Component className={classes} {...rest}>
      {ticks ? <PanelTicks /> : null}
      {children}
    </Component>
  )
}
