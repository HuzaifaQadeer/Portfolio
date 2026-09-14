'use client'

import { useCallback, useEffect, useRef } from 'react'

const MAX_DELAY_MS = 240

type RevealProps = {
  children: React.ReactNode
  delay?: number
  as?: 'div' | 'section' | 'li'
  className?: string
}

/**
 * Fade + small rise as the element scrolls into view.
 *
 * The `reveal` class (defined in app/globals.css) is NOT part of the server-rendered
 * markup — it is added on mount, and only when an observer can actually take it back
 * off again. So with JavaScript disabled, with IntersectionObserver missing, or with
 * reduced motion requested, the content simply renders visible: there is no code path
 * that can leave it stuck at opacity 0.
 *
 * Anything already inside the viewport at mount is left alone entirely. Above-the-fold
 * copy must be readable on first paint, not one observer callback later.
 */
export default function Reveal({ children, delay = 0, as = 'div', className }: RevealProps) {
  const elementRef = useRef<HTMLElement | null>(null)

  const setRef = useCallback((node: HTMLElement | null) => {
    elementRef.current = node
  }, [])

  useEffect(() => {
    const element = elementRef.current
    if (!element) return

    if (typeof IntersectionObserver === 'undefined') return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const rect = element.getBoundingClientRect()
    const alreadyOnScreen = rect.top < window.innerHeight && rect.bottom > 0
    if (alreadyOnScreen) return

    element.classList.add('reveal')

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue
          entry.target.classList.add('is-visible')
          observer.unobserve(entry.target)
        }
      },
      // Positive bottom margin: start the fade just before the element clears the fold.
      { threshold: 0.12, rootMargin: '0px 0px 10% 0px' },
    )

    observer.observe(element)
    return () => observer.disconnect()
  }, [])

  const style =
    delay > 0
      ? { transitionDelay: `${Math.min(Math.round(delay), MAX_DELAY_MS)}ms` }
      : undefined

  if (as === 'section') {
    return (
      <section ref={setRef} className={className} style={style}>
        {children}
      </section>
    )
  }

  if (as === 'li') {
    return (
      <li ref={setRef} className={className} style={style}>
        {children}
      </li>
    )
  }

  return (
    <div ref={setRef} className={className} style={style}>
      {children}
    </div>
  )
}
