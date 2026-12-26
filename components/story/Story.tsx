'use client'

import { useEffect, useRef, useState } from 'react'
import { steps } from '@/content/story'
import { filmSource } from '../filmSource'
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

/** On a touch screen one swipe goes one step on, and the picture plays there by itself. */
const TOUCH = '(hover: none) and (pointer: coarse)'
/** Seconds from one step to the next when it plays by itself. */
const PLAY = 1.7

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
    const touch = window.matchMedia(TOUCH)
    let stop = -1 // the step it plays towards (touch)
    let lastY = window.scrollY
    let moved = 0
    let held = -1 // the step it stood at when the finger came down
    let down = true
    let before = 0
    const input: StageInput = { progress: 0, pointerX: 0, pointerY: 0 }
    const pointer = { x: 0, y: 0 }

    const onPointer = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return
      pointer.x = e.clientX / window.innerWidth - 0.5
      pointer.y = 0.5 - e.clientY / window.innerHeight
    }
    const onResize = () => stage?.resize()
    const place = (el: HTMLElement) => {
      const span = (el.offsetHeight - (canvas.current?.clientHeight || window.innerHeight)) / 4.15
      return { span, at: (window.scrollY - el.offsetTop) / span }
    }
    const onTouch = () => {
      if (root.current && touch.matches && stop >= 0 && place(root.current).at < 4.1) held = stop
    }
    // the finger is lifted: a short swipe goes on to the next step, a long one no further than that, and after the last step come the films
    const onLift = (e: TouchEvent) => {
      const el = root.current
      if (!el || !touch.matches || stop < 0 || e.touches.length) return
      held = -1
      const { span, at } = place(el)
      const end = el.offsetTop + el.offsetHeight
      if (at <= 0 || window.scrollY >= end) return
      const to = at > 4.06 && down ? end : el.offsetTop + stop * span
      if (Math.abs(to - window.scrollY) > 4) window.scrollTo({ top: to, behavior: 'smooth' })
    }

    const tick = (ms: number) => {
      raf = requestAnimationFrame(tick)
      const el = root.current
      if (!el || !stage || !visible) return
      const span = (el.offsetHeight - (canvas.current?.clientHeight || window.innerHeight)) / (touch.matches ? 4.15 : 4.35)
      const y = window.scrollY
      const at = clamp((y - el.offsetTop) / span, 0, 4)
      const dt = Math.min(0.05, (ms - before) / 1000)
      before = ms
      if (!touch.matches) {
        eased = eased < 0 ? at : eased + (at - eased) * 0.16
        if (Math.abs(at - eased) < 0.0005) eased = at
      } else {
        // the scroll only says which step; the way there runs on the clock
        if (stop < 0) stop = eased = Math.round(at)
        if (Math.abs(y - lastY) > 0.5) {
          if (y > lastY) stop = Math.max(stop, Math.ceil(at - 0.12))
          else stop = Math.min(stop, Math.floor(at + 0.12))
          down = y > lastY
          moved = ms
        } else if (ms - moved > 220) stop = Math.round(at)
        if (held >= 0) stop = clamp(stop, held - 1, held + 1)
        lastY = y
        const d = stop - eased
        // nothing changes in the first part of a step: start where the movement starts
        if (d > 0 && eased - Math.floor(eased) < 0.28) eased = Math.floor(eased) + 0.28
        const pace = (dt * 0.72 * Math.max(1, Math.ceil(Math.abs(d)))) / PLAY
        eased = Math.abs(stop - eased) <= pace ? stop : eased + Math.sign(stop - eased) * pace
      }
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
          v.src = filmSource('/films/cannae-loop')
          v.preload = 'auto'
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
    window.addEventListener('touchstart', onTouch, { passive: true })
    window.addEventListener('touchend', onLift, { passive: true })
    return () => {
      gone = true
      cancelAnimationFrame(raf)
      seen.disconnect()
      window.removeEventListener('pointermove', onPointer)
      window.removeEventListener('resize', onResize)
      window.removeEventListener('touchstart', onTouch)
      window.removeEventListener('touchend', onLift)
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
        <video ref={video} src="/films/cannae-loop-480.mp4" poster="/films/cannae.webp" muted loop playsInline preload="none" className={still ? 'story-poster' : 'sr-only'} aria-hidden="true" tabIndex={-1} />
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
      {still ? null : [0, 1, 2, 3, 4].map((i) => <span key={i} className="story-stop" style={{ '--stop': i } as React.CSSProperties} aria-hidden="true" />)}
    </section>
  )
}
