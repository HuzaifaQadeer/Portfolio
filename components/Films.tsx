'use client'

import { useEffect, useRef, useState } from 'react'
import { films } from '@/content/story'
import { filmSource, followLine } from './filmSource'

/** One screen and a programme beside it. The film plays without sound until the visitor asks for it. */
export default function Films() {
  const [id, setId] = useState(films[0].id)
  const [sound, setSound] = useState(false)
  const [playing, setPlaying] = useState(false)
  const video = useRef<HTMLVideoElement>(null)
  const seen = useRef(false)
  const film = films.find((f) => f.id === id)!

  useEffect(() => {
    const v = video.current
    if (!v) return
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const look = new IntersectionObserver(
      ([e]) => {
        seen.current = e.isIntersecting
        if (!e.isIntersecting) v.pause()
        else if (!calm) void v.play().catch(() => {})
      },
      { threshold: 0.35 },
    )
    look.observe(v)
    // the first film is fetched while the visitor is still on the way to it
    const near = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return
        near.disconnect()
        if (!v.paused) return
        v.src = filmSource(`/films/${films[0].id}`)
        v.preload = 'auto'
      },
      { rootMargin: '150% 0px' },
    )
    near.observe(v)
    const stop = followLine(v)
    return () => {
      look.disconnect()
      near.disconnect()
      stop()
    }
  }, [])

  /** The mouse is on a title: fetch the start of that film already. */
  const warm = (next: string) => {
    if (next === id) return
    const w = document.createElement('video')
    w.preload = 'auto'
    w.muted = true
    w.src = filmSource(`/films/${next}`)
  }

  const choose = (next: string) => {
    const v = video.current
    setId(next)
    if (!v) return
    v.src = filmSource(`/films/${next}`)
    v.preload = 'auto'
    v.poster = `/films/${next}.webp`
    // on a phone the list is longer than the screen: bring the film that was tapped back into view
    const r = v.getBoundingClientRect()
    if (r.top < 64 || r.bottom > window.innerHeight) v.scrollIntoView({ block: 'center', behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })
    void v.play().catch(() => {})
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_21rem] lg:gap-12">
      <div>
        <div className="relative overflow-hidden rounded-[var(--radius)] bg-surface">
          <video
            ref={video}
            src={`/films/${films[0].id}-480.mp4`}
            poster={`/films/${films[0].id}.webp`}
            muted={!sound}
            loop
            playsInline
            preload="none"
            onPlay={() => setPlaying(true)}
            onPause={() => setPlaying(false)}
            aria-label={`${film.title}: a short part of the film`}
            className="aspect-video w-full object-cover"
          />
        </div>
        <div className="mt-4 flex flex-wrap gap-3">
          <button type="button" className="button" onClick={() => (playing ? video.current?.pause() : void video.current?.play())}>
            {playing ? 'Pause' : 'Play'}
          </button>
          <button type="button" className="button" aria-pressed={sound} onClick={() => setSound(!sound)}>
            {sound ? 'Sound off' : 'Sound on'}
          </button>
        </div>
      </div>
      <ul className="border-t border-line">
        {films.map((f) => (
          <li key={f.id} className="border-b border-line">
            <button type="button" onClick={() => choose(f.id)} onPointerEnter={(e) => { if (e.pointerType === 'mouse') warm(f.id) }} aria-pressed={f.id === id} className="group block w-full py-4 text-left">
              <span className={`block font-display text-xl leading-tight font-semibold transition-colors ${f.id === id ? 'text-accent' : 'text-fg group-hover:text-accent'}`}>{f.title}</span>
              <span className="mt-1 block text-[0.9375rem] text-faint">{f.made}</span>
              {f.id === id ? <span className="mt-2 block text-[0.9375rem] leading-normal text-muted">{f.note}</span> : null}
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}
