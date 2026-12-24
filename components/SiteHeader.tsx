'use client'

import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'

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
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (!open) return
    const key = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    const away = (e: PointerEvent) => !ref.current?.contains(e.target as Node) && setOpen(false)
    window.addEventListener('keydown', key)
    window.addEventListener('pointerdown', away)
    return () => {
      window.removeEventListener('keydown', key)
      window.removeEventListener('pointerdown', away)
    }
  }, [open])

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
      // clear glass while the story stands still under it; solid once its words start to move up
      const stage = under?.id === 'top' ? under.querySelector<HTMLElement>('.story-stage') : null
      if (stage && stage.getBoundingClientRect().top > -2) el.dataset.over = 'story'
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
    <header ref={ref} className="site-header" data-open={open || undefined}>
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
            <a href={cv} download className="link flex min-h-11 items-center px-3 font-semibold max-[349px]:hidden">
              Get my CV
            </a>
          ) : null}
          <button type="button" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)} className="-mr-3 flex min-h-11 min-w-16 items-center justify-center px-3 font-semibold md:hidden">
            {open ? 'Close' : 'Menu'}
          </button>
        </nav>
      </div>
      {open ? (
        <nav id="menu" aria-label="Menu" className="absolute inset-x-0 top-full border-b border-line bg-bg pb-4 md:hidden">
          <div className="wrap">
            {items.map((i) => (
              <Link key={i.href} href={i.href} onClick={() => setOpen(false)} className="flex min-h-13 items-center border-t border-line font-display text-xl font-semibold">
                {i.label}
              </Link>
            ))}
          </div>
        </nav>
      ) : null}
    </header>
  )
}
