import { Eyebrow } from '@/components/site/brand-motifs'
import { event } from '@/lib/site'

const audiences = [
  'Technology professionals and developers',
  'Founders and startup teams',
  'Investors and venture capital',
  'Government and policymakers',
  'Corporate organisations',
  'Academic institutions and students',
]

export function Overview() {
  return (
    <section aria-labelledby="overview-title" className="mx-auto max-w-7xl px-4 py-20 md:px-6 md:py-28">
      <div className="grid gap-12 lg:grid-cols-[1fr_1fr] lg:gap-20">
        <div className="flex flex-col gap-6">
          <Eyebrow>About the summit</Eyebrow>
          <h2 id="overview-title" className="text-3xl font-bold tracking-tight text-balance md:text-5xl">
            A northern home for Nigeria&apos;s digital future.
          </h2>
          <p className="text-lg leading-relaxed text-pretty text-muted-foreground">
            Kaduna Tech Summit gathers the people building, funding and regulating technology in Nigeria for one
            focused day of conversation, collaboration and opportunity. Organised by {event.organiser}, the summit is
            planned for up to {event.targetAttendance.toLocaleString('en-NG')} attendees.
          </p>
        </div>

        <div className="flex flex-col gap-5">
          <h3 className="text-sm font-semibold tracking-widest text-muted-foreground uppercase">Who should attend</h3>
          <ul className="grid gap-px overflow-hidden rounded-lg border border-border bg-border sm:grid-cols-2">
            {audiences.map((a) => (
              <li key={a} className="flex items-center gap-3 bg-background px-5 py-5 text-base font-medium">
                <span aria-hidden="true" className="size-2.5 shrink-0 -skew-x-12 bg-turquoise" />
                {a}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
