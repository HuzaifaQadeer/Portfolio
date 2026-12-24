'use client'

import Link from 'next/link'
import { useEffect, useRef } from 'react'

const items = [
  { label: 'Films', href: '/#films' },
  { label: 'shaloom', href: '/#shaloom' },
  { label: 'Skills', href: '/#skills' },
  { label: 'Projects', href: '/#projects' },
  { label: 'Contact', href: '/#contact' },
]

/** The header takes the tone (light or dark) of whichever section is under it. */
export default function SiteHeader({ name, cv }: { name: string; cv?: string }) {
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    let raf = 0
    const look = () => {
      raf = 0
      const under = [...document.querySelectorAll<HTMLElement>('[data-tone]')].find((s) => {
        const r = s.getBoundingClientRect()
        return r.top <= 40 && r.bottom > 40
      })
      el.classList.toggle('dark', under?.classList.contains('dark') ?? false)
      if (under?.id === 'top') el.dataset.over = 'story'
      else delete el.dataset.over
    }
    const ask = () => {
      if (!raf) raf = requestAnimationFrame(look)
    }
    look()
    // the story changes its own tone while the page stands on it
    const watch = new MutationObserver(ask)
    watch.observe(document.body, { subtree: true, childList: true, attributes: true, attributeFilter: ['data-tone'] })
    window.addEventListener('scroll', ask, { passive: true })
    window.addEventListener('resize', ask)
    return () => {
      cancelAnimationFrame(raf)
      watch.disconnect()
      window.removeEventListener('scroll', ask)
      window.removeEventListener('resize', ask)
    }
  }, [])

  return (
    <header ref={ref} className="site-header">
      <div className="wrap flex h-full items-center justify-between gap-4">
        <Link href="/" className="flex min-h-11 items-center font-display text-lg font-semibold whitespace-nowrap">
          {name}
        </Link>
        <nav aria-label="Main" className="flex items-center gap-1 text-[0.9375rem]">
          {items.map((i) => (
            <Link key={i.href} href={i.href} className="hidden min-h-11 items-center px-3 font-medium hover:text-accent md:flex">
              {i.label}
            </Link>
          ))}
          {cv ? (
            <a href={cv} download className="link flex min-h-11 items-center px-3 font-semibold">
              Get my CV
            </a>
          ) : null}
        </nav>
      </div>
    </header>
  )
}
