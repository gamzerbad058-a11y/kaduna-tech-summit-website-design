import Link from 'next/link'
import { event } from '@/lib/site'

export const metadata = { title: 'Summit editions', alternates: { canonical: '/editions' } }

export default function Editions() {
  return <section className="mx-auto max-w-6xl px-6 py-24">
    <h1 className="mb-12 text-5xl font-bold tracking-tight">Summit editions</h1>
    <Link className="block rounded-tr-[6rem] bg-midnight p-10 text-white hover:bg-summit" href="/editions/2027">
      <p className="font-mono text-sm text-turquoise uppercase">Inaugural edition</p>
      <h2 className="my-5 text-3xl font-semibold">Kaduna Tech Summit 2027 ↗</h2>
      {event.dateLabel} · {event.location}
    </Link>
  </section>
}
