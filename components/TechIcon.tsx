import { brandPaths, type BrandName } from '@/content/brand-paths'

type TechIconProps = {
  brand?: BrandName
  /** Used for the monogram fallback and for the accessible name when one is wanted. */
  name: string
  className?: string
}

/** First letter of each of the first two words: "Motion graphics" -> "MG", "Remotion" -> "R". */
function monogram(name: string) {
  const words = name.split(/[\s.]+/).filter(Boolean)
  if (words.length === 0) return '?'
  if (words.length === 1) return words[0]!.slice(0, 2).toUpperCase()
  return (words[0]![0]! + words[1]![0]!).toUpperCase()
}

/**
 * A single glyph for the Skills & Stack grid.
 *
 * Brand marks render monochrome through currentColor — never in the brand's own colour, which
 * keeps the grid reading as one set and avoids implying any endorsement. Anything with no
 * redistributable mark falls back to a monogram so the grid stays even.
 */
export default function TechIcon({ brand, name, className = 'size-6' }: TechIconProps) {
  if (brand && brandPaths[brand]) {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        aria-hidden="true"
        focusable="false"
        className={className}
      >
        <path d={brandPaths[brand]} />
      </svg>
    )
  }

  return (
    <span
      aria-hidden="true"
      className={`inline-flex items-center justify-center font-mono text-[0.6875rem] font-medium tracking-[0.04em] text-faint ${className}`}
    >
      {monogram(name)}
    </span>
  )
}
