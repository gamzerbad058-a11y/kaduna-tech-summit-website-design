import { Tracks } from '@/components/home/tracks'
import { Faq } from '@/components/home/faq'
import { Mic2, Store, Presentation, UsersRound } from 'lucide-react'
const experiences = [
  { icon: Mic2, title: 'On stage', text: 'Share a hard decision from your work and what it taught you.', link: '/become-a-speaker', action: 'Propose a talk' },
  { icon: Presentation, title: 'Startup pitch', text: 'Show a customer problem, your product and the progress you can prove.', link: '/startup-pitch', action: 'Prepare your pitch' },
  { icon: Store, title: 'Exhibition', text: 'Put your product in the hands of potential customers and hear their questions.', link: '/exhibition', action: 'Discuss a booth' },
  { icon: UsersRound, title: 'Workshops', text: 'Take a skill from your everyday work and teach it through a practical exercise.', link: '/workshops', action: 'Explore workshops' },
]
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
          <p className="mt-7 max-w-lg text-base leading-relaxed text-white/85 md:text-lg">An annual gathering in Northern Nigeria for founders, engineers, investors and public leaders to meet, share their work and build partnerships.</p>
          <div className="mt-9 flex flex-wrap items-center gap-6 text-sm font-semibold">
            <Link href="/about" className="inline-flex items-center gap-4 rounded-full bg-turquoise px-6 py-4 text-midnight hover:bg-white">Our story <ArrowRight size={17}/></Link>
            <Link className="inline-flex items-center gap-2 hover:text-turquoise" href="/sponsorship">Partner with us <ArrowUpRight size={18}/></Link>
          </div>
        </div>
        <div className="relative isolate aspect-[6/5] lg:aspect-square">
          <div className="absolute inset-0 overflow-hidden rounded-tr-[40%] rounded-bl-[40%]">
            <Image fill priority sizes="(min-width:1024px) 44vw, 95vw" className="object-cover" src="/images/discover-kaduna.png" alt="A northern Nigerian street at golden hour"/>
          </div>
          <svg aria-hidden="true" viewBox="0 0 100 100" className="absolute -top-3 -right-3 w-[29%] text-turquoise">
            {Array.from({length:12},(_,i)=><path key={i} d="M50 0V100" stroke="currentColor" strokeWidth="5" transform={`rotate(${15*i} 50 50)`}/>)}
          </svg>
          <div className="absolute right-0 bottom-0 bg-turquoise px-5 py-3 font-mono text-xs font-semibold tracking-widest text-midnight uppercase">Kaduna • NG</div>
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
    <section className="mx-auto max-w-[1440px] px-6 pt-20 md:px-12 xl:px-20">
      <div className="grid items-end gap-6 md:grid-cols-2">
        <div><p className="mb-4 font-mono text-sm tracking-widest text-summit uppercase">The 2027 programme</p>
        <h2 className="text-4xl font-bold tracking-tight md:text-5xl">One day in Kaduna.</h2></div>
        <p className="max-w-lg leading-7">We’re planning for 1,000 participants at our first edition. Explore the proposed formats and find a way to contribute as the programme takes shape.</p>
      </div>
      <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-4">
        {experiences.map(({icon:Icon,title,text,link,action},i)=><Link href={link} key={title} className={`group flex flex-col p-7 ${['bg-secondary text-midnight','bg-midnight text-white','bg-turquoise text-midnight','bg-summit text-white'][i]}`}>
          <Icon size={44} strokeWidth={1.5} className="mb-12 transition-transform group-hover:-translate-y-1"/>
          <h3 className="text-2xl font-bold">{title}</h3><p className="mt-3 mb-9 text-sm leading-6">{text}</p>
          <span className="mt-auto flex items-center justify-between border-t border-current/30 pt-4 text-sm font-semibold">{action}<ArrowUpRight size={18}/></span>
        </Link>)}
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
    <Tracks/>
    <section className="relative isolate overflow-hidden bg-midnight px-6 py-20 text-center text-white">
      <svg className="absolute inset-0 -z-10 h-full w-full text-turquoise/25" viewBox="0 0 1200 400" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        {Array.from({length:18},(_,i)=><circle key={i} cx="1200" cy="400" r={180+i*17} fill="none" stroke="currentColor"/>)}
      </svg>
      <h2 className="text-4xl font-bold tracking-tight">Why Kaduna?</h2>
      <p className="mx-auto my-6 max-w-2xl leading-relaxed">Kaduna’s universities, businesses and technology communities give founders a place to test ideas with students, researchers and local enterprises. The summit opens those conversations to partners from across Nigeria.</p>
      <Link href="/about/why-kaduna" className="font-semibold text-turquoise">Discover Kaduna →</Link>
    </section>
    <section className="mx-auto grid max-w-7xl gap-12 px-6 py-20 lg:grid-cols-2">
      <div><p className="mb-5 font-mono text-sm tracking-widest text-summit uppercase">Partner with KTS</p>
        <h2 className="max-w-lg text-4xl font-bold tracking-tight md:text-5xl">What could your organisation make possible?</h2>
        <p className="my-6 max-w-md leading-7">Help a student attend, give founders a place to demonstrate their products or bring industry experts into the classroom.</p>
        <Link className="inline-flex items-center gap-4 rounded-full bg-summit px-6 py-4 text-sm font-semibold text-white" href="/sponsorship">Request a sponsorship deck <ArrowUpRight size={18}/></Link>
      </div>
      <div className="self-center">
        {[['Community partnerships','Bring a group or recommend a facilitator.','/community-partners'],['Media coverage','Plan interviews and access the press kit.','/media-kit'],['Volunteering','Help visitors and speakers on the day.','/volunteer']].map(([heading,text,url])=><Link key={url} href={url} className="flex items-center justify-between gap-4 border-b py-6 hover:text-summit"><div><h3 className="text-xl font-semibold">{heading}</h3><p className="mt-2 text-sm">{text}</p></div><ArrowUpRight/></Link>)}
      </div>
    </section>
    <Faq/>
    <section className="bg-turquoise px-6 py-14 text-midnight"><div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-6">
      <div><h2 className="text-3xl font-bold tracking-tight md:text-4xl">Follow the first edition</h2><p className="mt-3">Check venue announcements, registration updates and opportunities.</p></div>
      <div className="flex flex-wrap gap-6 font-semibold"><Link href="/news">Summit news ↗</Link><Link href="/register">Attendance details ↗</Link><Link href="/contact">Contact us ↗</Link></div>
    </div></section>
  </>
}
