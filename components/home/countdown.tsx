'use client'

import { useEffect, useState } from 'react'

function remaining(target: number, now: number) {
  const diff = Math.max(0, target - now)
  return {
    days: Math.floor(diff / 86_400_000),
    hours: Math.floor((diff / 3_600_000) % 24),
    minutes: Math.floor((diff / 60_000) % 60),
    seconds: Math.floor((diff / 1000) % 60),
    done: diff === 0,
  }
}

export function Countdown({ target }: { target: string }) {
  const targetMs = new Date(target).getTime()
  const [now, setNow] = useState<number | null>(null)

  useEffect(() => {
    setNow(Date.now())
    const id = setInterval(() => setNow(Date.now()), 1000)
    return () => clearInterval(id)
  }, [])

  const t = now === null ? null : remaining(targetMs, now)

  if (t?.done) {
    return <p className="text-lg font-semibold">The summit is live in Kaduna.</p>
  }

  const units = [
    { label: 'Days', value: t?.days },
    { label: 'Hours', value: t?.hours },
    { label: 'Minutes', value: t?.minutes },
    { label: 'Seconds', value: t?.seconds },
  ]

  return (
    <div role="timer" aria-label="Time until the summit begins" className="grid grid-cols-4 gap-2 sm:gap-3">
      {units.map((u) => (
        <div
          key={u.label}
          className="flex flex-col items-center gap-1 rounded-md border border-summit-foreground/15 bg-midnight/40 px-2 py-3 sm:py-4"
        >
          <span
            className="font-mono text-2xl font-semibold tabular-nums sm:text-4xl"
            aria-live={u.label === 'Days' ? 'polite' : 'off'}
          >
            {u.value === undefined ? '--' : String(u.value).padStart(u.label === 'Days' ? 3 : 2, '0')}
          </span>
          <span className="text-[0.65rem] tracking-[0.2em] text-turquoise uppercase sm:text-xs">{u.label}</span>
        </div>
      ))}
    </div>
  )
}
