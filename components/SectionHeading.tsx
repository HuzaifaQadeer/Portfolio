type SectionTier = 'a' | 'b' | 'c'

type SectionHeadingProps = {
  title: string
  description?: string
  id?: string
  className?: string
}

/** The section's own ground and air, by weight. */
export const sectionTierClass: Record<SectionTier, string> = {
  a: 'bg-bg-raised py-20 sm:py-28',
  b: 'py-20 sm:py-24',
  c: 'bg-bg-raised py-16',
}

/** Section header: the h2 and an optional lead paragraph. `id` lands on the h2 so it can be linked to. */
export default function SectionHeading({ title, description, id, className }: SectionHeadingProps) {
  return (
    <header className={className ? `max-w-2xl ${className}` : 'max-w-2xl'}>
      <h2 id={id} className="text-[clamp(1.75rem,3.4vw,2.5rem)] leading-[1.1] font-semibold tracking-[-0.02em] text-fg">
        {title}
      </h2>
      {description ? <p className="lead mt-4">{description}</p> : null}
    </header>
  )
}
