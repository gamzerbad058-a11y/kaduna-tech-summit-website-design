'use client'

import { useState } from 'react'
import { Eyebrow } from '@/components/site/brand-motifs'
import type { Track } from '@/lib/data'
import { cn } from '@/lib/utils'

export function Tracks({ tracks }: { tracks: Track[] }) {
  const [active, setActive] = useState(0)
  const track = tracks[active]
  if (!track) return null

  return (
    <section aria-labelledby="tracks-title" className="bg-muted">
      <div className="mx-auto max-w-7xl px-4 py-20 md:px-6 md:py-28">
        <div className="flex flex-col gap-4">
          <Eyebrow>Summit tracks</Eyebrow>
          <h2 id="tracks-title" className="max-w-2xl text-3xl font-bold tracking-tight text-balance md:text-5xl">
            Ten tracks across the digital economy.
          </h2>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-[1.1fr_1fr]">
          <div role="tablist" aria-label="Summit tracks" aria-orientation="vertical" className="flex flex-col">
            {tracks.map((t, i) => (
              <button
                key={t.slug}
                role="tab"
                id={`tab-${t.slug}`}
                aria-selected={i === active}
                aria-controls="track-panel"
                tabIndex={i === active ? 0 : -1}
                onClick={() => setActive(i)}
                onKeyDown={(e) => {
                  if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
                    e.preventDefault()
                    const next = (i + (e.key === 'ArrowDown' ? 1 : -1) + tracks.length) % tracks.length
                    setActive(next)
                    document.getElementById(`tab-${tracks[next].slug}`)?.focus()
                  }
                }}
                className={cn(
                  'flex items-baseline gap-4 border-b border-border py-4 text-left text-lg font-semibold transition-colors focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none md:text-xl',
                  i === active ? 'text-primary' : 'text-foreground/70 hover:text-foreground',
                )}
              >
                <span aria-hidden="true" className={cn('h-0.5 shrink-0 self-center bg-current transition-all', i === active ? 'w-8' : 'w-3')} />
                {t.title}
              </button>
            ))}
          </div>

          <div
            id="track-panel"
            role="tabpanel"
            aria-labelledby={`tab-${track.slug}`}
            className="relative flex flex-col justify-between gap-10 self-start overflow-hidden rounded-lg bg-summit p-8 text-summit-foreground lg:sticky lg:top-28 lg:min-h-96"
          >
            <span aria-hidden="true" className="absolute -right-16 -bottom-24 size-72 rounded-full border-[18px] border-turquoise/70" />
            <div className="relative flex flex-col gap-4">
              <p className="font-mono text-sm text-turquoise">
                Track {active + 1} of {tracks.length}
              </p>
              <h3 className="text-3xl font-bold text-balance">{track.title}</h3>
              <p className="max-w-md leading-relaxed text-summit-foreground/80">{track.description}</p>
            </div>
            <p className="relative text-sm text-summit-foreground/70">Sessions and speakers for this track will be published with the programme.</p>
          </div>
        </div>
      </div>
    </section>
  )
}
