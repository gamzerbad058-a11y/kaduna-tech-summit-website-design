import Link from 'next/link'
import { Logo } from './logo'
import { event, navigation } from '@/lib/site'

const legal = [
  { label: 'Contact', href: '/contact' },
  { label: 'Privacy Policy', href: '/privacy' },
  { label: 'Terms and Conditions', href: '/terms' },
  { label: 'Cookie Policy', href: '/cookies' },
  { label: 'Code of Conduct', href: '/code-of-conduct' },
]

export function SiteFooter() {
  const groups = navigation.filter((g) => g.items)

  return (
    <footer className="bg-midnight text-summit-foreground">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 py-16 md:px-6 lg:grid-cols-[1.2fr_2fr]">
        <div className="flex flex-col gap-6">
          <Logo variant="reverse" className="h-14" />
          <p className="max-w-sm text-sm leading-relaxed text-summit-foreground/75">{event.tagline}</p>
          <dl className="flex flex-col gap-3 text-sm">
            <div>
              <dt className="text-xs tracking-widest text-turquoise uppercase">Inaugural edition</dt>
              <dd>
                {event.dateLabel} · {event.timeLabel}
              </dd>
            </div>
            <div>
              <dt className="text-xs tracking-widest text-turquoise uppercase">Location</dt>
              <dd>{event.location}</dd>
            </div>
            <div>
              <dt className="text-xs tracking-widest text-turquoise uppercase">Partnerships</dt>
              <dd className="flex flex-col">
                <a href={`mailto:${event.email}`} className="underline-offset-4 hover:underline">
                  {event.email}
                </a>
                <a href={event.phoneHref} className="underline-offset-4 hover:underline">
                  {event.phone}
                </a>
              </dd>
            </div>
          </dl>
        </div>

        <nav aria-label="Footer" className="grid grid-cols-2 gap-8 sm:grid-cols-3">
          {groups.map((group) => (
            <div key={group.label} className="flex flex-col gap-3">
              <h2 className="text-sm font-semibold">{group.label}</h2>
              <ul className="flex flex-col gap-2">
                {group.items!.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-sm text-summit-foreground/70 transition-colors hover:text-turquoise"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
      </div>

      <div className="border-t border-summit-foreground/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-6 text-xs text-summit-foreground/60 md:flex-row md:items-center md:justify-between md:px-6">
          <p>
            © {new Date().getFullYear()} {event.name}. Organised by {event.organiser}.
          </p>
          <ul className="flex flex-wrap gap-x-5 gap-y-2">
            {legal.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="hover:text-summit-foreground">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  )
}
