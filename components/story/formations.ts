/**
 * The five shapes the blocks take. There are 96 x 54 blocks: one per pixel of the film's screen in the last shape,
 * and the same blocks, moved, in the other four. Everything is worked out once, then the graphics card does the moving.
 */
export const COLS = 96
export const ROWS = 54
export const COUNT = COLS * ROWS

export const LINE = 'Eight legions. Rome had never sent so many men into one battle.'

/** The loudness of that line in the film's own voice recording, 96 slices over five seconds. */
const VOICE = [0, 0, 0.77, 0.65, 0.53, 0.17, 0.1, 0.07, 0.02, 0.03, 0.13, 0.22, 0.2, 0.43, 0.29, 0.33, 0.21, 0.28, 0.17, 0.1, 0.06, 0.07, 0.02, 0.02, 0.03, 0.01, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0.17, 1, 0.99, 0.46, 0.36, 0.3, 0.3, 0.7, 0.1, 0.09, 0.33, 0.32, 0.3, 0.62, 0.57, 0.19, 0.57, 0.57, 0.21, 0.03, 0.57, 0.53, 0.18, 0.04, 0.03, 0.03, 0.03, 0.17, 0.21, 0.28, 0.3, 0.33, 0.38, 0.31, 0.43, 0.42, 0.43, 0.87, 0.83, 0.85, 0.45, 0.17, 0.16, 0.24, 0.25, 0.13, 0.29, 0.36, 0.17, 0.06, 0.33, 0.69, 0.77, 0.67, 0.31, 0.24, 0.74, 0.87, 0.73, 0.7, 0.19]

/** The agents, placed as they work: the director in the middle, the builder and its helpers beside it. */
export const AGENTS = [
  { name: 'Director', at: [0, 0.35, 0], r: 0.78, n: 1100, tone: 0 },
  { name: 'Script writer', at: [-2.45, 1.8, -0.6], r: 0.42, n: 420, tone: 1 },
  { name: 'Builder', at: [2.1, 0.75, 0.5], r: 0.56, n: 640, tone: 1 },
  { name: 'Builder’s helpers', at: [3.45, -0.95, -0.5], r: 0.4, n: 400, tone: 2 },
  { name: 'Researcher', at: [3.15, 2.4, -1], r: 0.36, n: 360, tone: 2 },
  { name: 'Checker', at: [0.9, -1.95, 0.7], r: 0.42, n: 420, tone: 3 },
  { name: 'Sound designer', at: [-2.1, -1.4, 0.4], r: 0.4, n: 400, tone: 1 },
] as const
const LINKS: [number, number][] = [[0, 1], [0, 2], [2, 3], [2, 4], [2, 5], [0, 5], [0, 6]]

export type Shape = { pos: Float32Array; tone: Float32Array }
const shape = (): Shape => ({ pos: new Float32Array(COUNT * 4), tone: new Float32Array(COUNT) })
const random = (seed: number) => () => (seed = (seed * 16807) % 2147483647) / 2147483647

/** The line itself: blocks laid on the strokes of real letters. */
export function script(): Shape {
  const s = shape()
  const c = document.createElement('canvas')
  c.width = 1200
  c.height = 760
  const g = c.getContext('2d', { willReadFrequently: true })!
  g.font = '700 150px "Bricolage Grotesque Variable", system-ui, sans-serif'
  g.textBaseline = 'alphabetic'
  const lines: string[] = []
  let line = ''
  for (const word of LINE.split(' ')) {
    const next = line ? `${line} ${word}` : word
    if (g.measureText(next).width > c.width - 20) {
      lines.push(line)
      line = word
    } else line = next
  }
  lines.push(line)
  lines.forEach((l, i) => g.fillText(l, 0, 132 + i * 146))
  const { data } = g.getImageData(0, 0, c.width, c.height)
  let step = 4
  let points: [number, number][] = []
  for (; step < 14; step += 0.25) {
    points = []
    for (let y = step / 2; y < c.height; y += step)
      for (let x = step / 2; x < c.width; x += step) if (data[(Math.floor(y) * c.width + Math.floor(x)) * 4 + 3] > 120) points.push([x, y])
    if (points.length <= COUNT) break
  }
  const k = 5.1 / c.width
  for (let i = 0; i < COUNT; i++) {
    const p = points[Math.floor((i / COUNT) * points.length)]
    const spare = i > 0 && points[Math.floor(((i - 1) / COUNT) * points.length)] === p
    s.pos.set([(p[0] - c.width / 2) * k, (c.height / 2 - p[1]) * k, spare ? -0.02 : 0, spare ? 0 : step * k * 0.9], i * 4)
  }
  return s
}

/** The voice: 96 bars, 54 blocks each, as tall as the narrator is loud. */
export function voice(): Shape {
  const s = shape()
  for (let i = 0; i < COUNT; i++) {
    const col = i % COLS
    const row = Math.floor(i / COLS)
    const loud = 0.03 + VOICE[col] * 1.7
    s.pos.set([(col - COLS / 2 + 0.5) * 0.062, ((row + 0.5) / ROWS - 0.5) * 2 * loud, 0, 0.046], i * 4)
    s.tone[i] = Math.abs(row / ROWS - 0.5) > 0.36 ? 1 : 0
  }
  return s
}

/** The agents: a ball of blocks each, and a string of blocks for every line of work between two of them. */
export function agents(): Shape {
  const s = shape()
  const r = random(5)
  let i = 0
  for (const a of AGENTS)
    for (let j = 0; j < a.n; j++, i++) {
      const y = 1 - (2 * (j + 0.5)) / a.n
      const t = j * 2.39996
      const q = Math.sqrt(1 - y * y)
      s.pos.set([a.at[0] + Math.cos(t) * q * a.r, a.at[1] + y * a.r, a.at[2] + Math.sin(t) * q * a.r, 0.05], i * 4)
      s.tone[i] = a.tone
    }
  const rest = COUNT - i
  for (let j = 0; j < rest; j++, i++) {
    const [a, b] = LINKS[j % LINKS.length].map((n) => AGENTS[n].at)
    const t = Math.floor(j / LINKS.length) / (rest / LINKS.length)
    const w = Math.sin(t * Math.PI) * 0.18
    s.pos.set([a[0] + (b[0] - a[0]) * t + (r() - 0.5) * 0.05, a[1] + (b[1] - a[1]) * t + w, a[2] + (b[2] - a[2]) * t + (r() - 0.5) * 0.05, 0.03], i * 4)
    s.tone[i] = 4
  }
  return s
}

/** Cannae, 216 BC: the deep Roman column inside Hannibal's bent line, the Libyans turned in on both sides, the riders behind. */
export function battle(): Shape {
  const s = shape()
  const r = random(9)
  const romans = 2640
  const put = (i: number, x: number, z: number, tone: number, size = 0.062) => {
    s.pos.set([x + (r() - 0.5) * 0.03, -1.1, z + (r() - 0.5) * 0.03, size], i * 4)
    s.tone[i] = tone
  }
  let i = 0
  for (; i < romans; i++) put(i, ((i % 44) - 21.5) * 0.088, 1.6 - Math.floor(i / 44) * 0.078, 0)
  const line = 1144
  for (let j = 0; j < line; j++, i++) {
    const x = ((j % 88) - 43.5) / 43.5
    put(i, x * 2.75, -3.35 - Math.floor(j / 88) * 0.085 + 0.75 * x * x, 1)
  }
  const wing = 420
  for (const side of [-1, 1]) for (let j = 0; j < wing; j++, i++) put(i, side * (2.35 + Math.floor(j / 42) * 0.09), 1.5 - (j % 42) * 0.105, 2)
  const horse = COUNT - i
  for (let j = 0; j < horse; j++, i++) put(i, ((j % 56) - 27.5) * 0.1, 2.35 + Math.floor(j / 56) * 0.15, 3, 0.08)
  return s
}

/** The film: every block is one pixel of the screen. */
export function screen(): Shape {
  const s = shape()
  for (let i = 0; i < COUNT; i++) {
    const col = i % COLS
    const row = Math.floor(i / COLS)
    s.pos.set([(col - COLS / 2 + 0.5) * 0.0805, (ROWS / 2 - row - 0.5) * 0.0805, 0, 0.0805], i * 4)
  }
  return s
}
