'use client'

import Link from 'next/link'
import { useRef, useState } from 'react'
import samples from '@/content/ask-samples.json'

type Hit = { project: string; title: string; heading: string; text: string; score: number }
type Index = { model: string; pooling: 'cls'; normalize: boolean; query_prefix: string; dimensions: number; scale: number; vectors: string; chunks: Omit<Hit, 'score'>[] }
type Search = (question: string) => Promise<Hit[]>

/** Loads the notes and the small embedding model. Only called when somebody asks a question of their own. */
async function load(onProgress: (percent: number) => void): Promise<Search> {
  const [index, { pipeline }] = await Promise.all([
    fetch('/ask/index.json').then((r) => {
      if (!r.ok) throw new Error('index')
      return r.json() as Promise<Index>
    }),
    import('@huggingface/transformers'),
  ])
  const embed = await pipeline('feature-extraction', index.model, {
    dtype: 'q8',
    progress_callback: (p) => {
      if (p.status === 'progress' && p.file.endsWith('.onnx')) onProgress(Math.round(p.progress))
    },
  })
  const vectors = new Int8Array(Uint8Array.from(atob(index.vectors), (c) => c.charCodeAt(0)).buffer)
  return async (question) => {
    const query = (await embed(index.query_prefix + question, { pooling: index.pooling, normalize: index.normalize })).data as Float32Array
    return index.chunks
      .map((chunk, i) => {
        let dot = 0
        for (let j = 0; j < index.dimensions; j++) dot += query[j] * vectors[i * index.dimensions + j]
        return { ...chunk, score: dot * index.scale }
      })
      .sort((a, b) => b.score - a.score)
      .slice(0, 3)
  }
}

/** The notes are markdown; only lists and code marks occur in them. */
const plain = (text: string) => text.replace(/`/g, '').split(/\n+/).map((l) => l.replace(/^[-*] |^\d+\. /, ''))

export default function AskDemo({ pages }: { pages: string[] }) {
  const [asked, setAsked] = useState(samples[0].question)
  const [hits, setHits] = useState<Hit[]>(samples[0].hits)
  const [text, setText] = useState('')
  const [status, setStatus] = useState('')
  const [busy, setBusy] = useState(false)
  const search = useRef<Promise<Search> | null>(null)

  const ask = async (e: React.FormEvent) => {
    e.preventDefault()
    const question = text.trim()
    if (!question || busy) return
    setBusy(true)
    try {
      if (!search.current) {
        setStatus('Loading the search model (about 34 MB, once)…')
        search.current = load((percent) => setStatus(`Loading the search model (about 34 MB, once)… ${percent}%`))
      }
      const run = await search.current
      setStatus('Searching…')
      setHits(await run(question))
      setAsked(question)
      setStatus('')
    } catch {
      search.current = null
      setStatus('The search model could not be loaded. The questions above work without it.')
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="grid gap-10 lg:grid-cols-[minmax(0,24rem)_minmax(0,1fr)] lg:gap-16">
      <div>
        <ul className="border-t border-border">
          {samples.map((s) => (
            <li key={s.question} className="border-b border-border">
              <button
                type="button"
                aria-pressed={asked === s.question}
                onClick={() => {
                  setAsked(s.question)
                  setHits(s.hits)
                  setStatus('')
                }}
                className={`w-full py-3.5 text-left font-semibold transition-colors ${asked === s.question ? 'text-accent' : 'text-fg hover:text-accent'}`}
              >
                {s.question}
              </button>
            </li>
          ))}
        </ul>
        <form onSubmit={ask} className="mt-6">
          <label htmlFor="ask-question" className="font-semibold">
            Or ask your own
          </label>
          <div className="mt-2 flex gap-2">
            <input
              id="ask-question"
              value={text}
              onChange={(e) => setText(e.target.value)}
              maxLength={200}
              autoComplete="off"
              className="min-h-[2.875rem] w-full min-w-0 rounded-[var(--radius)] border border-dim bg-surface-2 px-3.5 text-fg"
            />
            <button type="submit" disabled={busy || !text.trim()} className="button button-main disabled:opacity-50">
              Ask
            </button>
          </div>
          <p role="status" className="mt-3 min-h-6 text-[0.9375rem] text-faint">
            {status}
          </p>
        </form>
      </div>
      <div aria-live="polite">
        <p className="text-faint">Closest passages for “{asked}”</p>
        <ol className="mt-4 border-t border-border">
          {hits.map((h) => (
            <li key={h.project + h.heading + h.text.slice(0, 20)} className="border-b border-border py-5">
              <p className="flex flex-wrap items-baseline justify-between gap-x-6">
                <span className="font-display text-lg font-semibold">
                  {pages.includes(h.project) ? (
                    <Link href={`/projects/${h.project}`} className="link">
                      {h.title}
                    </Link>
                  ) : (
                    h.title
                  )}
                  <span className="font-sans text-base font-normal text-faint">, {h.heading.split(' > ').pop()}</span>
                </span>
                <span className="text-[0.9375rem] text-faint tabular-nums">similarity {h.score.toFixed(2)}</span>
              </p>
              <div className="mt-2 max-w-2xl space-y-1 leading-relaxed text-muted">
                {plain(h.text).map((l) => (
                  <p key={l}>{l}</p>
                ))}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </div>
  )
}
