'use client'

import Link from 'next/link'
import { useState } from 'react'
import { proof, roles, type RoleId } from '@/content/proof'

/** Skills beside the place where each was used. Picking a role brings that role's evidence to the top. */
export default function Skills() {
  const [role, setRole] = useState<RoleId>('agents')
  const mine = proof.filter((p) => p.roles.includes(role))

  return (
    <div>
      <div role="group" aria-label="Show the evidence for a role" className="flex flex-wrap gap-2">
        {roles.map((r) => (
          <button
            key={r.id}
            type="button"
            aria-pressed={r.id === role}
            onClick={() => setRole(r.id)}
            className={`min-h-11 rounded-[var(--radius)] px-4 font-semibold transition-colors ${r.id === role ? 'bg-fg text-bg' : 'bg-surface text-muted hover:text-fg'}`}
          >
            {r.label}
          </button>
        ))}
      </div>
      <ul className="mt-10 border-t border-border" aria-live="polite">
        {mine.map((p) => (
          <li key={p.skill} className="grid gap-x-10 gap-y-3 border-b border-border py-7 md:grid-cols-[minmax(0,14rem)_minmax(0,1fr)] lg:grid-cols-[minmax(0,17rem)_minmax(0,1fr)_minmax(0,14rem)]">
            <h3 className="text-xl leading-snug font-semibold">{p.skill}</h3>
            <p className="max-w-2xl leading-relaxed text-muted">{p.did}</p>
            <div className="md:col-start-2 lg:col-start-3">
              <Link href={p.where.href} className="link font-semibold">
                {p.where.label}
              </Link>
              <p className="mt-1.5 text-[0.9375rem] leading-normal text-faint">{p.tools.join(', ')}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}
