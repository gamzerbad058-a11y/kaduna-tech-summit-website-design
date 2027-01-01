export const event = {
  name: 'Kaduna Tech Summit',
  edition: '2027',
  abbreviation: 'KTS2027',
  organiser: 'KABYTE TECHNOLOGIES LTD',
  founder: 'Khalifa Yunusa Ahmad',
  tagline: 'Connecting Talent, Technology and Opportunity.',
  description:
    "Join innovators, founders, investors, industry leaders and policymakers in Kaduna for a day of meaningful conversations, collaboration and opportunities shaping Nigeria's digital future.",
  startsAt: '2027-09-25T09:00:00+01:00',
  endsAt: '2027-09-25T18:00:00+01:00',
  dateLabel: 'Saturday, 25 September 2027',
  shortDate: '25 September 2027',
  timeLabel: '9:00 AM WAT',
  location: 'Kaduna, Nigeria',
  venue: null as string | null,
  targetAttendance: 1000,
  url: 'https://www.kadunatechsummit.com',
  email: 'partnership@kadunatechsummit.com',
  phone: '+234 813 292 4823',
  phoneHref: 'tel:+2348132924823',
}

export type NavGroup = {
  label: string
  href?: string
  items?: { label: string; href: string; description: string }[]
}

export const navigation: NavGroup[] = [
  { label: 'Home', href: '/' },
  {
    label: 'About',
    items: [
      { label: 'About the Summit', href: '/about', description: 'Purpose, objectives and expected impact.' },
      { label: 'Vision and Mission', href: '/about/vision-and-mission', description: 'What the summit sets out to achieve.' },
      { label: 'Why Kaduna', href: '/about/why-kaduna', description: 'A northern hub for technology and enterprise.' },
      { label: 'Organising Team', href: '/about/organising-team', description: 'The people behind KTS2027.' },
    ],
  },
  {
    label: 'Summit',
    items: [
      { label: '2027 Edition', href: '/editions/2027', description: 'Explore the inaugural summit.' },
      { label: 'All Editions', href: '/editions', description: 'Browse the summit by year.' },
      { label: 'Summit Agenda', href: '/agenda', description: 'The full day, session by session.' },
      { label: 'Speakers', href: '/speakers', description: 'Voices shaping the conversation.' },
      { label: 'Summit Tracks', href: '/tracks', description: 'Ten themes across the digital economy.' },
      { label: 'Workshops', href: '/workshops', description: 'Practical, hands-on learning.' },
    ],
  },
  {
    label: 'Get Involved',
    items: [
      { label: 'Become a Speaker', href: '/become-a-speaker', description: 'Share your expertise on stage.' },
      { label: 'Become a Volunteer', href: '/volunteer', description: 'Help deliver the summit.' },
      { label: 'Startup Pitch', href: '/startup-pitch', description: 'Pitch to investors and partners.' },
      { label: 'Community Partnership', href: '/community-partners', description: 'Bring your tech community.' },
    ],
  },
  {
    label: 'Partners',
    items: [
      { label: 'Become a Sponsor', href: '/sponsorship', description: 'Position your brand at the centre.' },
      { label: 'Become an Exhibitor', href: '/exhibition', description: 'Showcase products and services.' },
      { label: 'Our Partners', href: '/partners', description: 'Organisations supporting KTS2027.' },
    ],
  },
  {
    label: 'Media',
    items: [
      { label: 'News and Updates', href: '/news', description: 'Announcements from the summit team.' },
      { label: 'Media Accreditation', href: '/media-accreditation', description: 'Apply to cover the summit.' },
      { label: 'Media Kit', href: '/media-kit', description: 'Logos, colours and brand guidance.' },
      { label: 'Gallery', href: '/gallery', description: 'Photos and video from the day.' },
    ],
  },
  {
    label: 'Plan Your Visit',
    items: [
      { label: 'Venue', href: '/venue', description: 'Location, directions and access.' },
      { label: 'Accommodation', href: '/accommodation', description: 'Where to stay in Kaduna.' },
      { label: 'Transportation', href: '/transportation', description: 'Getting to and around Kaduna.' },
      { label: 'Frequently Asked Questions', href: '/faqs', description: 'Answers before you arrive.' },
    ],
  },
]

export const tracks = [
  {
    slug: 'ai-and-data',
    title: 'Artificial Intelligence and Data',
    description:
      'Practical applications of AI and data across public services, business and research, with attention to responsible adoption in the Nigerian context.',
  },
  {
    slug: 'fintech-digital-economy',
    title: 'Fintech and Digital Economy',
    description:
      'Payments, digital banking, inclusion and the infrastructure that moves value across Northern Nigeria and beyond.',
  },
  {
    slug: 'startups-entrepreneurship',
    title: 'Startups and Entrepreneurship',
    description:
      'Building, funding and scaling companies from the North — from first product to first hire to first investor.',
  },
  {
    slug: 'cybersecurity',
    title: 'Cybersecurity',
    description:
      'Protecting people, businesses and institutions as more of daily life moves online.',
  },
  {
    slug: 'software-development',
    title: 'Software Development',
    description:
      'Engineering practice, tooling and careers for developers building products used by millions.',
  },
  {
    slug: 'digital-transformation',
    title: 'Digital Transformation',
    description:
      'How organisations modernise operations, services and culture with technology.',
  },
  {
    slug: 'investment-venture-capital',
    title: 'Investment and Venture Capital',
    description:
      'Capital flows, investor expectations and the opportunity in emerging northern ecosystems.',
  },
  {
    slug: 'technology-in-education',
    title: 'Technology in Education',
    description:
      'Digital skills, edtech and partnerships that prepare students for the future of work.',
  },
  {
    slug: 'innovation-in-agriculture',
    title: 'Innovation in Agriculture',
    description:
      "Agritech that supports farmers, supply chains and food security in one of Nigeria's key agricultural regions.",
  },
  {
    slug: 'government-digital-policy',
    title: 'Government and Digital Policy',
    description:
      'Policy, regulation and public-sector technology that enable a thriving digital economy.',
  },
]

export const faqs = [
  {
    q: 'When and where is Kaduna Tech Summit 2027?',
    a: 'The summit takes place on Saturday, 25 September 2027, starting at 9:00 AM WAT in Kaduna, Nigeria. The specific venue will be announced soon.',
  },
  {
    q: 'How do I register to attend?',
    a: 'Registration details are coming soon. Subscribe to summit updates and we will notify you as soon as registration opens.',
  },
  {
    q: 'Who should attend?',
    a: 'Technology professionals, developers, founders, investors, government representatives, corporate organisations, academic institutions, students and anyone interested in the future of technology in Nigeria.',
  },
  {
    q: 'Is there a fee to attend?',
    a: 'Ticket categories and any applicable fees will be published when registration opens.',
  },
  {
    q: 'How can my organisation sponsor or exhibit?',
    a: 'Email partnership@kadunatechsummit.com or visit the sponsorship page to submit an enquiry. Our partnerships team will share available opportunities.',
  },
  {
    q: 'Can I apply to speak or pitch my startup?',
    a: 'Yes. Speaker and startup pitch applications will open on this website. Subscribe to updates to be notified when they do.',
  },
  {
    q: 'Will the venue be accessible?',
    a: 'Accessibility is a priority. The registration form will include a field for accessibility requirements, and venue accessibility details will be published with the venue announcement.',
  },
]

export const placeholderPages: Record<string, { title: string; eyebrow: string; body: string }> = {
  about: { eyebrow: 'About', title: 'About the Summit', body: 'The full story of Kaduna Tech Summit — its purpose, objectives and the impact it aims to create.' },
  'about/vision-and-mission': { eyebrow: 'About', title: 'Vision and Mission', body: 'Our vision and mission for technology in Kaduna and Northern Nigeria.' },
  'about/why-kaduna': { eyebrow: 'About', title: 'Why Kaduna', body: 'Why Kaduna is the right home for a national conversation about technology, enterprise and investment.' },
  'about/organising-team': { eyebrow: 'About', title: 'Organising Team', body: 'Members of the organising committee will be published here once confirmed.' },
  agenda: { eyebrow: 'Programme', title: 'Summit Agenda', body: 'The full programme is being curated. Sessions will be published here with times in WAT.' },
  speakers: { eyebrow: 'Programme', title: 'Speakers', body: 'Speakers will be announced soon. Subscribe to updates to hear first.' },
  tracks: { eyebrow: 'Programme', title: 'Summit Tracks', body: 'Detailed track pages with sessions and speakers will be published as the programme is confirmed.' },
  workshops: { eyebrow: 'Programme', title: 'Workshops', body: 'Practical workshops will be announced with the programme.' },
  'become-a-speaker': { eyebrow: 'Get Involved', title: 'Become a Speaker', body: 'Speaker applications will open soon.' },
  volunteer: { eyebrow: 'Get Involved', title: 'Become a Volunteer', body: 'Volunteer applications will open soon.' },
  'startup-pitch': { eyebrow: 'Get Involved', title: 'Startup Pitch', body: 'Startup pitch applications will open soon.' },
  'community-partners': { eyebrow: 'Get Involved', title: 'Community Partnership', body: 'Tech communities can partner with the summit. Applications will open soon.' },
  sponsorship: { eyebrow: 'Partners', title: 'Become a Sponsor', body: 'Sponsorship opportunities are available. Contact partnership@kadunatechsummit.com to request the sponsorship deck.' },
  exhibition: { eyebrow: 'Partners', title: 'Become an Exhibitor', body: 'Exhibition opportunities are available. Contact partnership@kadunatechsummit.com for details.' },
  partners: { eyebrow: 'Partners', title: 'Our Partners', body: 'Confirmed partners and sponsors will be listed here once announced.' },
  news: { eyebrow: 'Media', title: 'News and Updates', body: 'Official announcements from the summit team will be published here.' },
  'media-accreditation': { eyebrow: 'Media', title: 'Media Accreditation', body: 'Media accreditation applications will open soon.' },
  'media-kit': { eyebrow: 'Media', title: 'Media Kit', body: 'Approved logos, brand colours and guidelines will be available to download here.' },
  gallery: { eyebrow: 'Media', title: 'Gallery', body: 'Photos and video will be published after the summit.' },
  venue: { eyebrow: 'Plan Your Visit', title: 'Venue', body: 'Kaduna, Nigeria. Venue announcement coming soon.' },
  accommodation: { eyebrow: 'Plan Your Visit', title: 'Accommodation', body: 'Accommodation guidance will be published with the venue announcement.' },
  transportation: { eyebrow: 'Plan Your Visit', title: 'Transportation', body: 'Travel and transport guidance will be published with the venue announcement.' },
  faqs: { eyebrow: 'Plan Your Visit', title: 'Frequently Asked Questions', body: 'Answers to common questions are on the homepage. A full FAQ page is on the way.' },
  register: { eyebrow: 'Registration', title: 'Registration details coming soon', body: 'Registration for Kaduna Tech Summit 2027 will open shortly. Subscribe to updates to be notified the moment it does.' },
  contact: { eyebrow: 'Contact', title: 'Contact the Summit Team', body: 'Reach us at partnership@kadunatechsummit.com or +234 813 292 4823.' },
  privacy: { eyebrow: 'Legal', title: 'Privacy Policy', body: 'Our privacy policy will be published before registration opens.' },
  terms: { eyebrow: 'Legal', title: 'Terms and Conditions', body: 'Event terms and conditions will be published before registration opens.' },
  cookies: { eyebrow: 'Legal', title: 'Cookie Policy', body: 'Our cookie policy will be published here.' },
  'code-of-conduct': { eyebrow: 'Legal', title: 'Code of Conduct', body: 'The summit code of conduct will be published before registration opens.' },
}
