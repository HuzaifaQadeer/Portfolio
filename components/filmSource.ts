/**
 * Every film is stored in two sizes (480 and 720 lines) and two formats (tools/films.py). The page picks:
 * 480 on a phone or a slow line, 720 on a big screen with a line that can carry it, and AV1 where the browser plays it.
 */

/** How fast this visitor's line is, in Mbit/s: measured on the files the page has already fetched. */
function lineSpeed(): number | undefined {
  const seen = (performance.getEntriesByType('resource') as PerformanceResourceTiming[])
    .filter((r) => r.transferSize > 30_000 && r.responseEnd > r.responseStart)
    .map((r) => (r.transferSize * 8) / 1000 / (r.responseEnd - r.responseStart))
  if (seen.length) return Math.max(...seen)
  return (navigator as Navigator & { connection?: { downlink?: number } }).connection?.downlink
}

let av1: boolean | undefined

/** `name` is the path without its ending: "/films/cannae". */
export function filmSource(name: string): string {
  const net = (navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } }).connection
  const phone = Math.min(window.screen.width, window.screen.height) < 600
  const slow = net?.saveData || (net?.effectiveType && net.effectiveType !== '4g') || (lineSpeed() ?? 0) < 3
  av1 ??= document.createElement('video').canPlayType('video/mp4; codecs="av01.0.05M.08"') === 'probably'
  return `${name}-${phone || slow ? 480 : 720}${av1 ? '-av1' : ''}.mp4`
}

/** Two rescues: a film that stands still for more than a second goes on with the small one from the same place; one that will not play in AV1 goes on in H.264. */
export function followLine(v: HTMLVideoElement): () => void {
  let timer = 0
  const plain = () => {
    if (!v.src.includes('-av1')) return
    av1 = false
    const going = v.autoplay || !v.paused
    v.src = v.src.replace('-av1', '')
    if (going) void v.play().catch(() => {})
  }
  const wait = () => {
    window.clearTimeout(timer)
    if (!v.src.includes('-720')) return
    timer = window.setTimeout(() => {
      const at = v.currentTime
      const going = !v.paused
      v.src = v.src.replace('-720', '-480')
      v.addEventListener('loadedmetadata', () => { v.currentTime = at }, { once: true })
      if (going) void v.play().catch(() => {})
    }, 1200)
  }
  const fine = () => window.clearTimeout(timer)
  v.addEventListener('error', plain)
  v.addEventListener('waiting', wait)
  v.addEventListener('playing', fine)
  v.addEventListener('pause', fine)
  return () => {
    fine()
    v.removeEventListener('error', plain)
    v.removeEventListener('waiting', wait)
    v.removeEventListener('playing', fine)
    v.removeEventListener('pause', fine)
  }
}
