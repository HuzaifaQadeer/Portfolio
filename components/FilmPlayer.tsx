'use client'

import { useEffect, useRef } from 'react'
import { filmSource, followLine } from './filmSource'

/** A film with the browser's own controls. Its first seconds are fetched when it comes near the screen, so it starts when it is pressed. */
export default function FilmPlayer({ name, poster, label, className }: { name: string; poster?: string; label: string; className?: string }) {
  const video = useRef<HTMLVideoElement>(null)
  useEffect(() => {
    const v = video.current
    if (!v) return
    const near = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return
      near.disconnect()
      if (!v.paused) return
      v.src = filmSource(name) // the address first: with preload set first the browser would fetch both
      v.preload = 'metadata'
    }, { rootMargin: '60% 0px' })
    near.observe(v)
    const stop = followLine(v)
    return () => {
      near.disconnect()
      stop()
    }
  }, [name])
  return <video ref={video} src={`${name}-480.mp4`} poster={poster} controls playsInline preload="none" aria-label={label} className={className} />
}
