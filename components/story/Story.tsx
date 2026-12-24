'use client'

import { useEffect, useRef, useState } from 'react'
import { steps } from '@/content/story'
import type { Stage, StageInput } from './stage'

const clamp = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x))
const smooth = (a: number, b: number, x: number) => {
  const t = clamp((x - a) / (b - a))
  return t * t * (3 - 2 * t)
}

/** Scroll position (in screens) to story position: each shape rests a while before it becomes the next one. */
const settle = (x: number) => {
  const i = Math.min(Math.floor(x), 3)
  return i + smooth(0.42, 1, x - i)
}

/**
 * The opening of the page: the headline, then the line of script that becomes a film as the page is scrolled.
 * Without WebGL, or when less motion is asked for, the same words stand as plain sections beside a still of the film.
 */
export default function Story({ children }: { children: React.ReactNode }) {
  const root = useRef<HTMLElement>(null)
  const canvas = useRef<HTMLCanvasElement>(null)
  const video = useRef<HTMLVideoElement>(null)
  const captions = useRef<(HTMLElement | null)[]>([])
  const labels = useRef<(HTMLSpanElement | null)[]>([])
  const [still, setStill] = useState(false)
  const [names, setNames] = useState<string[]>([])

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setStill(true)
      return
    }
    let stage: Stage | undefined
    let raf = 0
    let gone = false
    let visible = true
    let eased = -1
    const input: StageInput = { progress: 0, pointerX: 0, pointerY: 0 }
    const pointer = { x: 0, y: 0 }

    const onPointer = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return
      pointer.x = e.clientX / window.innerWidth - 0.5
      pointer.y = 0.5 - e.clientY / window.innerHeight
    }
    const onResize = () => stage?.resize()

    const tick = (ms: number) => {
      raf = requestAnimationFrame(tick)
      const el = root.current
      if (!el || !stage || !visible) return
      const span = (el.offsetHeight - (canvas.current?.clientHeight || window.innerHeight)) / 4.35
      const at = clamp((window.scrollY - el.offsetTop) / span, 0, 4)
      eased = eased < 0 ? at : eased + (at - eased) * 0.16
      if (Math.abs(at - eased) < 0.0005) eased = at
      input.progress = settle(eased)
      input.pointerX += (pointer.x - input.pointerX) * 0.06
      input.pointerY += (pointer.y - input.pointerY) * 0.06
      captions.current.forEach((c, i) => {
        if (!c) return
        const on = i === 0 ? 1 - smooth(0.3, 0.55, eased) : smooth(i - 0.28, i - 0.02, eased) * (i === 4 ? 1 : 1 - smooth(i + 0.36, i + 0.6, eased))
        c.style.opacity = String(on)
        c.style.transform = `translateY(${(1 - on) * (eased > i ? -24 : 24)}px)`
        c.style.visibility = on < 0.01 ? 'hidden' : 'visible'
      })
      const dark = eased > 1.62
      if (dark !== el.classList.contains('dark')) {
        el.classList.toggle('dark', dark)
        el.dataset.tone = dark ? 'dark' : 'light'
      }
      const v = video.current
      if (v) {
        // fetched once somebody scrolls, so it is ready by the time the blocks need it
        if (eased > 0.15 && v.preload !== 'auto') {
          v.preload = 'auto'
          v.load()
        }
        if (eased > 2.6 && v.paused) void v.play().catch(() => {})
        if (eased < 2.5 && !v.paused) v.pause()
      }
      stage.frame(ms / 1000)
      const show = smooth(1.86, 2, input.progress) * (1 - smooth(2, 2.14, input.progress))
      labels.current.forEach((l, i) => {
        if (!l || !stage) return
        l.style.opacity = String(show)
        const half = l.offsetWidth / 2 + 8
        l.style.transform = `translate(${clamp(stage.labels[i].x, half, window.innerWidth - half)}px, ${stage.labels[i].y}px) translateX(-50%)`
      })
    }

    /** Portrait: the picture stands above the words, and below them at the start. A phone on its side: right of them. */
    const freeSpace = (w: number, h: number) => {
      const top = 72
      const side = w > h
      if (side && h >= 560) return null
      return captions.current.map((c, i) => {
        if (!c) return { x: 0, y: top, w, h: h / 2 }
        if (side) {
          const x = c.offsetLeft + c.offsetWidth + (i === 2 ? 56 : 28)
          return { x, y: top, w: Math.max(120, w - x - 24), h: h - top - 20 }
        }
        const pad = i === 4 ? 0 : Math.max(i === 2 ? 28 : 22, w * 0.055)
        const y = i === 0 ? c.offsetTop + c.offsetHeight + 28 : top
        const end = i === 0 ? h - 28 : c.offsetTop - 24
        return { x: pad, y, w: w - pad * 2, h: Math.max(90, end - y) }
      })
    }

    const start = async () => {
      try {
        await document.fonts.load('700 150px "Bricolage Grotesque Variable"').catch(() => {})
        const { createStage } = await import('./stage')
        if (gone || !canvas.current || !video.current) return
        stage = createStage(canvas.current, video.current, input, freeSpace)
        setNames(stage.labels.map((l) => l.name))
        canvas.current.style.opacity = '1'
        raf = requestAnimationFrame(tick)
      } catch {
        setStill(true)
      }
    }
    void start()

    const seen = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting
      if (!visible) video.current?.pause()
    })
    if (root.current) seen.observe(root.current)
    window.addEventListener('pointermove', onPointer, { passive: true })
    window.addEventListener('resize', onResize)
    return () => {
      gone = true
      cancelAnimationFrame(raf)
      seen.disconnect()
      window.removeEventListener('pointermove', onPointer)
      window.removeEventListener('resize', onResize)
      stage?.dispose()
    }
  }, [])

  return (
    <section ref={root} id="top" data-tone="light" className={still ? 'story story-still' : 'story'} aria-label="From one line of script to a film">
      <div className="story-stage">
        {still ? null : (
          <>
            <canvas ref={canvas} className="story-canvas" aria-hidden="true" />
            <div className="story-labels" aria-hidden="true">
              {names.map((n, i) => (
                <span key={n} ref={(el) => { labels.current[i] = el }}>{n}</span>
              ))}
            </div>
          </>
        )}
        <video ref={video} src="/films/cannae-loop.mp4" poster="/films/cannae.jpg" muted loop playsInline preload="none" className={still ? 'story-poster' : 'sr-only'} aria-hidden="true" tabIndex={-1} />
        <div className="wrap story-words">
          <div ref={(el) => { captions.current[0] = el }} className="story-hero">{children}</div>
          {steps.map((s, i) => (
            <div key={s.id} ref={(el) => { captions.current[i + 1] = el }} className={`story-step story-step-${s.id}`}>
              <h2>{s.title}</h2>
              <p>{s.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
