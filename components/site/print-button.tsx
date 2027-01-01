'use client'

import { Printer } from 'lucide-react'

export function PrintButton() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="inline-flex h-11 items-center gap-2 rounded-md bg-summit px-5 font-semibold text-summit-foreground transition-colors hover:bg-cobalt"
    >
      <Printer className="size-4" aria-hidden="true" />
      Print or save as PDF
    </button>
  )
}
