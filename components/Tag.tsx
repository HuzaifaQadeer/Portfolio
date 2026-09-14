type TagProps = {
  children: React.ReactNode
  /**
   * Renders an unsupplied value as a dashed, visibly unfilled slot rather than
   * a real label. Call sites pass `isPlaceholder(item)`.
   */
  muted?: boolean
}

/**
 * Stack / dependency label. Deliberately text, never a logo: the precision of
 * 'FFmpeg (filter_complex)' is the part a reviewer scans for, and a logo can
 * only ever say FFmpeg.
 *
 * Sans, not the old mono-uppercase — mono is reserved for eyebrows, section
 * counters, status chips and dates. Sized to wrap rather than truncate, since
 * some stack entries are still 'TODO: …' sentences and a clipped placeholder
 * would read as a real short label.
 */
export default function Tag({ children, muted = false }: TagProps) {
  const tone = muted
    ? 'border-dashed border-border bg-transparent text-faint'
    : 'border-border bg-surface-2 text-muted'

  return (
    <span
      className={`inline-flex max-w-full items-center rounded-[var(--radius)] border px-2.5 py-1 text-sm leading-snug break-words ${tone}`}
    >
      {children}
    </span>
  )
}
