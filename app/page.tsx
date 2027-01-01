import Image from 'next/image'
import Link from 'next/link'
import { ArrowUpRight, ArrowRight } from 'lucide-react'
import { event } from '@/lib/site'

const paths = [
  ['Founders', 'Show what you’re building and meet potential partners.', '/startup-pitch'],
  ['Developers & students', 'Explore topics from artificial intelligence to digital infrastructure.', '/tracks'],
  ['Community leaders', 'Bring your network into the summit and help shape participation.', '/community-partners'],
  ['Companies & institutions', 'Support a programme or introduce your work to new audiences.', '/sponsorship'],
]

export default function Home() {
  return <>
    <section className="relative isolate overflow-hidden bg-midnight text-white">
      <div className="mx-auto grid max-w-[1440px] items-center gap-10 px-6 py-14 md:px-12 lg:grid-cols-[1.1fr_1fr] lg:py-20 xl:px-20">
        <div>
          <p className="mb-7 flex items-center gap-3 font-mono text-xs tracking-widest uppercase"><span className="h-0.5 w-10 bg-turquoise"/>Annual gathering · Kaduna, Nigeria</p>
          <h1 className="text-[clamp(3.6rem,7.6vw,7.3rem)] leading-[0.97] font-bold tracking-[-0.065em]">Kaduna<br/>Tech <span className="text-turquoise">Summit</span></h1>
          <p className="mt-7 max-w-lg text-base leading-relaxed text-white/85 md:text-lg">Every year in Kaduna, people who build, fund and use technology come together to share ideas and find collaborators across Nigeria.</p>
          <div className="mt-9 flex flex-wrap items-center gap-6 text-sm font-semibold">
            <Link href="/about" className="inline-flex items-center gap-4 rounded-full bg-turquoise px-6 py-4 text-midnight hover:bg-white">About the summit <ArrowRight size={17}/></Link>
            <Link className="inline-flex items-center gap-2 hover:text-turquoise" href="/sponsorship">Partner with us <ArrowUpRight size={18}/></Link>
          </div>
        </div>
        <div className="relative isolate aspect-[6/5]">
          <div className="absolute inset-0 overflow-hidden rounded-tr-[40%] rounded-bl-[40%]">
            <Image fill priority sizes="(min-width:1024px) 44vw, 95vw" className="object-cover" src="/images/discover-kaduna.png" alt="A northern Nigerian street at golden hour"/>
          </div>
          <svg aria-hidden="true" viewBox="0 0 100 100" className="absolute -top-3 -right-3 w-[29%] text-turquoise">
            {Array.from({length:12},(_,i)=><path key={i} d="M50 0V100" stroke="currentColor" strokeWidth="5" transform={`rotate(${15*i} 50 50)`}/>)}
          </svg>
          <div className="absolute bottom-0 left-0 grid size-[25%] grid-cols-2 gap-1" aria-hidden="true">
            {Array.from({length:4},(_,i)=><div key={i} className="rounded-tr-full bg-summit"/>)}
          </div>
        </div>
      </div>
    </section>
    <section className="bg-summit text-white">
      <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-6 px-6 py-9 md:px-12 xl:px-20">
        <div><p className="mb-1 font-mono text-xs tracking-widest uppercase">Inaugural edition</p><h2 className="text-3xl font-bold">KTS {event.edition}</h2></div>
        <div><p className="text-xl font-semibold">{event.dateLabel}</p><p>{event.timeLabel} · {event.location}</p></div>
        <Link href="/editions/2027" className="inline-flex items-center gap-5 rounded-full bg-white px-6 py-4 text-sm font-semibold text-midnight hover:bg-turquoise">Explore KTS 2027 <ArrowUpRight size={18}/></Link>
      </div>
    </section>
    <section className="mx-auto grid max-w-[1440px] gap-12 px-6 py-20 md:px-12 lg:grid-cols-2 xl:px-20">
      <div><p className="font-mono text-sm tracking-widest text-summit uppercase">Our community</p>
        <h2 className="mt-4 mb-8 max-w-lg text-4xl leading-tight font-bold tracking-tight md:text-5xl">Where do you fit in?</h2>
        <Image width={640} height={400} className="aspect-[16/10] w-full rounded-tr-[6rem] object-cover" src="/images/startup-founders.png" alt="Founders demonstrating a mobile app"/>
      </div>
      <div className="self-center border-t">{paths.map(([title,body,href])=><Link key={href} href={href} className="group flex items-center justify-between gap-6 border-b py-6 hover:text-summit">
        <div><h3 className="text-xl font-semibold">{title}</h3><p className="mt-2 max-w-md text-sm leading-relaxed text-midnight/75">{body}</p></div><ArrowUpRight className="shrink-0 text-summit"/>
      </Link>)}</div>
    </section>
    <section className="bg-secondary px-6 py-20 text-center">
      <h2 className="text-4xl font-bold tracking-tight">Why Kaduna?</h2>
      <p className="mx-auto my-6 max-w-2xl leading-relaxed">Kaduna’s universities, businesses and technology communities give founders a place to test ideas with students, researchers and local enterprises. The summit opens those conversations to partners from across Nigeria.</p>
      <Link href="/about/why-kaduna" className="font-semibold text-summit">Discover Kaduna →</Link>
    </section>
  </>
}
