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
    a: 'Registration details are coming soon. Visit the attendance page to request an email update.',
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
    a: 'Yes. Speaker and startup pitch applications will open on this website. Contact the team to express interest.',
  },
  {
    q: 'Will the venue be accessible?',
    a: 'Contact the team with access needs while the venue is being confirmed.',
  },
]

export const pages: Record<string, { title: string; eyebrow: string; body: string; sections: string[][]; related: string[] }> = {
  "about": {
    "eyebrow": "About",
    "title": "About the Summit",
    "body": "Kaduna Tech Summit is an annual meeting place for people building technology in Nigeria and the people who use it.",
    "sections": [
      [
        "Why we gather",
        "A founder needs a first customer. A student wants to see how a product team works. A public agency needs a better way to deliver a service. We bring these perspectives into the same room in Kaduna."
      ],
      [
        "Our first edition",
        "Kabyte Technologies Ltd is organising the inaugural summit for 25 September 2027. We aim to welcome 1,000 participants for one day of talks, demonstrations and introductions."
      ]
    ],
    "related": [
      "about/vision-and-mission",
      "about/organising-team"
    ]
  },
  "about/vision-and-mission": {
    "eyebrow": "About",
    "title": "Vision and Mission",
    "body": "We want technology businesses and careers to grow in Kaduna, with stronger connections to the rest of Nigeria.",
    "sections": [
      [
        "Our mission",
        "Give local builders a place to demonstrate work, compare approaches with peers and meet people who can help them reach customers."
      ],
      [
        "What progress looks like",
        "We want to see student projects find mentors, founders start pilot projects and institutions keep working with local teams after the summit. These are goals for the first edition."
      ]
    ],
    "related": [
      "about/why-kaduna",
      "community-partners"
    ]
  },
  "about/why-kaduna": {
    "eyebrow": "About",
    "title": "Why Kaduna",
    "body": "Kaduna brings education, commerce and public services into the same conversation about technology.",
    "sections": [
      [
        "From campus to customers",
        "A prototype built on campus might solve an inventory problem for a local shop. Seeing the shopkeeper try it can reveal more than another week of design work."
      ],
      [
        "Questions rooted in the region",
        "How can a farmer compare prices with limited connectivity? What would make digital payments easier for small traders? These are the kinds of practical questions we want teams to explore together."
      ]
    ],
    "related": [
      "tracks",
      "startup-pitch"
    ]
  },
  "about/organising-team": {
    "eyebrow": "About",
    "title": "Organising Team",
    "body": "Kabyte Technologies Ltd organises Kaduna Tech Summit. Khalifa Yunusa Ahmad is the founder and project initiator.",
    "sections": [
      [
        "Programme and participation",
        "For speaking, workshops or startup demonstrations, include the proposed topic, intended audience and a short example of your work when contacting the team."
      ],
      [
        "Partnerships and operations",
        "For sponsorship, community collaboration or exhibition requests, name your organisation and the outcome you want to achieve. For visitor support, include the edition and your question."
      ]
    ],
    "related": [
      "contact",
      "volunteer"
    ]
  },
  "agenda": {
    "eyebrow": "Programme",
    "title": "Summit Agenda",
    "body": "Saturday, 25 September 2027 · Kaduna, Nigeria · 9:00 AM WAT. The session timetable is being prepared.",
    "sections": [
      [
        "Plan your day",
        "Save the date and choose a topic you want to explore. The proposed programme combines talks and panels with product demonstrations and time for introductions."
      ],
      [
        "Session announcements",
        "Check this page before travelling for confirmed times, speaker names and room details. The calendar download saves the whole event in West Africa Time."
      ]
    ],
    "related": [
      "tracks",
      "workshops"
    ]
  },
  "speakers": {
    "eyebrow": "Programme",
    "title": "Speakers",
    "body": "The first speaker line-up is in preparation. We welcome ideas from practitioners, researchers, founders and public service teams.",
    "sections": [
      [
        "What makes a useful talk?",
        "Take one real decision and show how it played out. Explain what you tried, what changed and what someone facing the same problem could do differently."
      ],
      [
        "Suggest a voice",
        "Have a practitioner in mind? Send the team a public profile, the topic they know well and why their experience matters to the audience. Ask before sharing personal contact details."
      ]
    ],
    "related": [
      "become-a-speaker",
      "agenda"
    ]
  },
  "tracks": {
    "eyebrow": "Programme",
    "title": "Summit Tracks",
    "body": "Explore ten areas of technology through the challenges facing Nigerian businesses, communities and institutions.",
    "sections": [
      [
        "Choose your focus",
        "Select a topic to read its scope. Use it to shape a talk proposal or decide which people you want to meet."
      ],
      [
        "Connect the topics",
        "A digital payments product might involve security, policy and user research. Follow more than one track as the programme develops."
      ]
    ],
    "related": [
      "workshops",
      "agenda"
    ]
  },
  "workshops": {
    "eyebrow": "Programme",
    "title": "Workshops",
    "body": "We are exploring practical sessions where participants can work through a problem alongside a facilitator.",
    "sections": [
      [
        "For learners",
        "Look for prerequisites, tools and expected outcomes when sessions are listed. Places and equipment requirements have yet to be confirmed."
      ],
      [
        "For facilitators",
        "Propose an exercise someone can complete during the session. Include the starting skill level, software needed and an example of the finished work."
      ]
    ],
    "related": [
      "become-a-speaker",
      "tracks"
    ]
  },
  "become-a-speaker": {
    "eyebrow": "Get Involved",
    "title": "Become a Speaker",
    "body": "Prepare a session proposal for the inaugural summit. Formal submissions are not yet open.",
    "sections": [
      [
        "Shape your proposal",
        "Choose one summit track. Draft a title, a short summary and three things participants should be able to do afterwards. Indicate whether you prefer a talk, panel or workshop."
      ],
      [
        "Introduce yourself",
        "Include a short biography, your role and a public example of your work. You can send a topic enquiry now. An enquiry does not secure a speaking slot."
      ]
    ],
    "related": [
      "tracks",
      "speakers"
    ]
  },
  "volunteer": {
    "eyebrow": "Get Involved",
    "title": "Become a Volunteer",
    "body": "Help visitors find their way, support sessions or work with exhibitors on summit day. Volunteer selection has yet to begin.",
    "sections": [
      [
        "Explore a role",
        "Guest services suits people who enjoy welcoming visitors. Programme support involves keeping sessions on time. Media support involves coordinating coverage with the organising team."
      ],
      [
        "Prepare your interest",
        "Tell us your preferred role, relevant experience and availability in Kaduna on 25 September. Wait for a confirmed assignment before making travel commitments."
      ]
    ],
    "related": [
      "code-of-conduct",
      "venue"
    ]
  },
  "startup-pitch": {
    "eyebrow": "Get Involved",
    "title": "Startup Pitch",
    "body": "The proposed pitch programme gives founders a way to explain their product to prospective users, partners and investors.",
    "sections": [
      [
        "Build a short demonstration",
        "Start with a specific customer problem. Show how your product solves it and share evidence from real users where available. Use sample data in your demo."
      ],
      [
        "Make a clear request",
        "Are you seeking a pilot customer, distribution partner or investment? Explain what you need and why. Formal applications and selection criteria are pending. Keep confidential materials private."
      ]
    ],
    "related": [
      "exhibition",
      "tracks"
    ]
  },
  "community-partners": {
    "eyebrow": "Get Involved",
    "title": "Community Partnership",
    "body": "Student societies, developer groups, innovation hubs and professional networks can help shape participation in Kaduna.",
    "sections": [
      [
        "Bring a community",
        "Suggest a topic your members care about, recommend a facilitator or coordinate a group visit. Tell us where your group is based and who it serves."
      ],
      [
        "Start a collaboration",
        "Share a public community link and one concrete activity you can lead. We can discuss communications, access needs and how the partnership should be acknowledged."
      ]
    ],
    "related": [
      "partners",
      "volunteer"
    ]
  },
  "sponsorship": {
    "eyebrow": "Partners",
    "title": "Become a Sponsor",
    "body": "Reach founders, developers, students and institutional decision-makers at the inaugural Kaduna Tech Summit.",
    "sections": [
      [
        "Choose an objective",
        "Support student participation, demonstrate a product or meet potential business partners. We can discuss visibility, exhibition space and community activities around your objectives."
      ],
      [
        "Request the sponsorship deck",
        "Email your organisation, contact person, target audience and preferred involvement. Ask for the current proposal and available options. Benefits and fees depend on written agreement."
      ]
    ],
    "related": [
      "exhibition",
      "partners"
    ]
  },
  "exhibition": {
    "eyebrow": "Partners",
    "title": "Become an Exhibitor",
    "body": "Show how your product works to people who could use it, distribute it or build with it.",
    "sections": [
      [
        "Plan a demonstration",
        "Design a short hands-on experience. Bring sample data and a backup demonstration that works offline. Decide how you will ask visitors for permission to follow up."
      ],
      [
        "Request space",
        "Describe your product, staffing, display size, power and connectivity needs. Ask for the floor plan and rates before committing. Space is subject to venue confirmation."
      ]
    ],
    "related": [
      "sponsorship",
      "venue"
    ]
  },
  "partners": {
    "eyebrow": "Partners",
    "title": "Our Partners",
    "body": "We welcome businesses, universities, public institutions, technology communities and media organisations.",
    "sections": [
      [
        "Ways to collaborate",
        "A university might bring student teams. A company could provide technical mentors or fund participation. A media organisation could document founders’ work."
      ],
      [
        "Partner recognition",
        "Public listings are reserved for confirmed collaborations. Send a proposal describing your contribution and who would benefit. Logo placement requires approval from both sides."
      ]
    ],
    "related": [
      "community-partners",
      "sponsorship"
    ]
  },
  "news": {
    "eyebrow": "Media",
    "title": "News and Updates",
    "body": "Updates from the organising team for the first Kaduna Tech Summit.",
    "sections": [
      [
        "Save the date · 25 September 2027",
        "The inaugural summit is planned for Saturday at 9:00 AM WAT in Kaduna. The specific venue and admission details have yet to be announced."
      ],
      [
        "Partnership enquiries are open",
        "Organisations can now contact the team to discuss exhibitions, community involvement and sponsorship for the first edition. Request a proposal through the sponsorship page."
      ]
    ],
    "related": [
      "editions/2027",
      "sponsorship"
    ]
  },
  "media-accreditation": {
    "eyebrow": "Media",
    "title": "Media Accreditation",
    "body": "Journalists, photographers, broadcasters and independent publishers can contact the team about covering the summit.",
    "sections": [
      [
        "Prepare a coverage brief",
        "Include your outlet, public portfolio, story angle, crew size and any interview or filming requests. Mention equipment that may need special access."
      ],
      [
        "Access and consent",
        "Accreditation is pending. Arrange interviews with the subject’s agreement and respect requests to stay off camera. A press enquiry does not grant venue access."
      ]
    ],
    "related": [
      "media-kit",
      "code-of-conduct"
    ]
  },
  "media-kit": {
    "eyebrow": "Media",
    "title": "Media Kit",
    "body": "Use these details when preparing an article, event listing or interview request.",
    "sections": [
      [
        "Short description",
        "Kaduna Tech Summit is an annual technology gathering organised by Kabyte Technologies Ltd in Kaduna, Nigeria. Its inaugural edition is planned for 25 September 2027."
      ],
      [
        "Editorial use",
        "Use Kaduna Tech Summit on first mention and KTS afterwards. The edition abbreviation is KTS2027. Keep the artwork in its original colours and proportions. Ask before using the mark in advertising."
      ]
    ],
    "related": [
      "media-accreditation",
      "news"
    ]
  },
  "gallery": {
    "eyebrow": "Media",
    "title": "Gallery",
    "body": "The first summit takes place in September 2027. Until then, explore the visual identity for the inaugural edition.",
    "sections": [
      [
        "Event coverage",
        "This archive will distinguish summit photography from promotional illustrations. No photographs from earlier editions exist."
      ],
      [
        "Contributing images",
        "Photographers can share a portfolio link and a coverage idea. Include credit requirements and obtain permission from identifiable subjects before offering images for publication."
      ]
    ],
    "related": [
      "media-kit",
      "media-accreditation"
    ]
  },
  "venue": {
    "eyebrow": "Plan Your Visit",
    "title": "Venue",
    "body": "Kaduna, Nigeria · Saturday, 25 September 2027 · 9:00 AM WAT. The venue address is awaiting confirmation.",
    "sections": [
      [
        "Before booking",
        "Wait for a named venue and entrance directions before choosing accommodation based on distance. Check this page again close to the event."
      ],
      [
        "Access requirements",
        "Contact the team early about step-free access, seating or communication support. Describe the accommodation you need without sharing medical records."
      ]
    ],
    "related": [
      "transportation",
      "accommodation"
    ]
  },
  "accommodation": {
    "eyebrow": "Plan Your Visit",
    "title": "Accommodation",
    "body": "Choose a place to stay once the venue is confirmed. No official summit hotel or discounted room block has been announced.",
    "sections": [
      [
        "Compare options",
        "Check the travel time to the venue, cancellation deadline, breakfast hours and total cost including charges. Confirm accessibility directly with the property."
      ],
      [
        "Planning a group stay",
        "Ask for a written quote showing room types, occupancy and payment terms. Confirm who will handle changes if someone in your group cancels."
      ]
    ],
    "related": [
      "venue",
      "transportation"
    ]
  },
  "transportation": {
    "eyebrow": "Plan Your Visit",
    "title": "Transportation",
    "body": "Plan your arrival around the 9:00 AM WAT start on Saturday, 25 September.",
    "sections": [
      [
        "Coming from outside Kaduna",
        "Confirm current departure times, arrival points and return options with your transport provider. Allow time for the journey from your arrival point to the venue."
      ],
      [
        "Moving around the city",
        "Use the official entrance address once published. Agree a pickup point with your driver or group. No shuttle service or dedicated parking has been confirmed."
      ]
    ],
    "related": [
      "venue",
      "accommodation"
    ]
  },
  "faqs": {
    "eyebrow": "Plan Your Visit",
    "title": "Frequently Asked Questions",
    "body": "Find answers about attendance, the programme and partnership opportunities.",
    "sections": [
      [
        "Planning your visit",
        "The event starts at 9:00 AM WAT. The team will share the venue address once confirmed."
      ],
      [
        "Still have a question?",
        "Contact the organisers with the edition and your question so it reaches the right team."
      ]
    ],
    "related": [
      "contact",
      "register"
    ]
  },
  "register": {
    "eyebrow": "Registration",
    "title": "Attend KTS 2027",
    "body": "Registration for 2027 has yet to open. You can save the date now or request an email update.",
    "sections": [
      [
        "Who can attend?",
        "We welcome students, developers, founders, investors, educators and public sector teams. Admission categories, fees and capacity limits will be announced when registration opens."
      ],
      [
        "Before you travel",
        "A calendar entry or email enquiry does not reserve a place. Wait for registration instructions and an attendance confirmation before relying on a seat."
      ]
    ],
    "related": [
      "faqs",
      "agenda"
    ]
  },
  "contact": {
    "eyebrow": "Contact",
    "title": "Contact the Summit Team",
    "body": "Reach Kabyte Technologies Ltd, organiser of Kaduna Tech Summit, by email or phone.",
    "sections": [
      [
        "General enquiries",
        "Mention the edition and the help you need. For group attendance, include an estimated group size and a single contact person."
      ],
      [
        "Partnership and press enquiries",
        "Include your organisation, website, proposed activity and any deadline. For interview requests, mention the topic and publication date."
      ]
    ],
    "related": [
      "sponsorship",
      "media-kit"
    ]
  },
  "privacy": {
    "eyebrow": "Legal",
    "title": "Privacy Policy",
    "body": "This notice explains how Kabyte Technologies Ltd handles information when you visit the summit website or contact the team.",
    "sections": [
      [
        "Visiting the website",
        "Vercel hosts this site and processes technical request information to deliver pages. The site includes Vercel Web Analytics for aggregate traffic measurement. See the cookie policy for more information."
      ],
      [
        "Enquiries and your choices",
        "When you email or call, you share your contact details and message so the team can respond. Share only what is necessary. Contact the organiser to ask about retention, access, correction, deletion or restriction of your information. You may also raise concerns with the Nigeria Data Protection Commission."
      ]
    ],
    "related": [
      "cookies",
      "contact"
    ]
  },
  "terms": {
    "eyebrow": "Legal",
    "title": "Terms and Conditions",
    "body": "These terms cover use of the public summit website and its event information.",
    "sections": [
      [
        "Event information",
        "The programme, venue and opportunities may change. Sending an enquiry, downloading a calendar file or expressing interest does not confirm a booking, partnership or speaking slot."
      ],
      [
        "Responsible use",
        "Respect the rights of speakers, photographers and brand owners. Do not misrepresent an affiliation with the summit, disrupt the website or use published contact details for unsolicited bulk messages."
      ]
    ],
    "related": [
      "code-of-conduct",
      "privacy"
    ]
  },
  "cookies": {
    "eyebrow": "Legal",
    "title": "Cookie Policy",
    "body": "Cookies are small files a website can store in your browser. This page explains how the public summit website uses browser technology.",
    "sections": [
      [
        "Website measurement",
        "This site includes Vercel Web Analytics. Vercel describes this service as cookie-free. It measures aggregate visits and popular pages. The public pages do not set advertising cookies in the site code."
      ],
      [
        "Your controls",
        "Use your browser’s privacy settings to inspect or remove site data and block cookies. External websites and email services you open from here have their own settings and privacy notices."
      ]
    ],
    "related": [
      "privacy",
      "contact"
    ]
  },
  "code-of-conduct": {
    "eyebrow": "Legal",
    "title": "Code of Conduct",
    "body": "Everyone taking part in summit sessions, exhibitions and online discussions should be able to participate without harassment.",
    "sections": [
      [
        "Respect people and their work",
        "Avoid intimidation, discrimination and unwanted contact. Ask before recording a conversation, photographing someone or adding their details to a mailing list. Respect a refusal immediately."
      ],
      [
        "Raise a concern",
        "Speak to an organiser or use the contact details here. If comfortable, share when and where it happened and what support you need. Do not publish another person’s private details."
      ]
    ],
    "related": [
      "contact",
      "privacy"
    ]
  }
}
