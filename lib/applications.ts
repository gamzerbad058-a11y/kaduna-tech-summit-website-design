import type { ApplicationType } from '@/lib/data'

export type FieldDef = {
  name: string
  label: string
  kind: 'text' | 'email' | 'url' | 'tel' | 'number' | 'textarea' | 'select'
  required?: boolean
  max?: number
  options?: string[]
  /** Options are filled from the current edition's tracks at render and validation time. */
  optionsFrom?: 'tracks'
  hint?: string
  autoComplete?: string
}

export type FileDef = {
  name: string
  label: string
  required: boolean
  accept: string[]
  hint: string
}

export type ApplicationConfig = {
  type: ApplicationType
  path: string
  eyebrow: string
  title: string
  intro: string
  prefix: string
  organisationLabel: string
  organisationRequired: boolean
  fields: FieldDef[]
  file?: FileDef
  points: string[]
}

const NIGERIAN_STATES = [
  'Abia', 'Adamawa', 'Akwa Ibom', 'Anambra', 'Bauchi', 'Bayelsa', 'Benue', 'Borno', 'Cross River', 'Delta',
  'Ebonyi', 'Edo', 'Ekiti', 'Enugu', 'FCT Abuja', 'Gombe', 'Imo', 'Jigawa', 'Kaduna', 'Kano', 'Katsina',
  'Kebbi', 'Kogi', 'Kwara', 'Lagos', 'Nasarawa', 'Niger', 'Ogun', 'Ondo', 'Osun', 'Oyo', 'Plateau', 'Rivers',
  'Sokoto', 'Taraba', 'Yobe', 'Zamfara', 'Outside Nigeria',
]

export const states = NIGERIAN_STATES

const PDF = 'application/pdf'
const PPTX = 'application/vnd.openxmlformats-officedocument.presentationml.presentation'
const IMAGES = ['image/jpeg', 'image/png', 'image/webp']

export const MAX_UPLOAD_BYTES = 10 * 1024 * 1024

export const applications: Record<ApplicationType, ApplicationConfig> = {
  speaker: {
    type: 'speaker',
    path: '/become-a-speaker',
    eyebrow: 'Get Involved',
    title: 'Become a Speaker',
    intro:
      'Share practical expertise with founders, developers, investors and policymakers. The programme team reviews every proposal and will contact shortlisted applicants.',
    prefix: 'SPK',
    organisationLabel: 'Organisation',
    organisationRequired: true,
    points: [
      'Keynotes, panels, talks, firesides and workshops are all considered.',
      'Proposals grounded in Nigerian and African context are prioritised.',
      'Shortlisted speakers will be contacted by the programme team.',
    ],
    fields: [
      { name: 'job_title', label: 'Job title', kind: 'text', required: true, max: 120, autoComplete: 'organization-title' },
      { name: 'country', label: 'Country', kind: 'text', required: true, max: 80, autoComplete: 'country-name' },
      { name: 'linkedin_url', label: 'LinkedIn profile', kind: 'url', max: 300 },
      { name: 'bio', label: 'Short biography', kind: 'textarea', required: true, max: 1500, hint: 'Up to 1,500 characters, written in the third person.' },
      { name: 'proposed_title', label: 'Proposed session title', kind: 'text', required: true, max: 160 },
      { name: 'track', label: 'Most relevant track', kind: 'select', required: true, optionsFrom: 'tracks' },
      { name: 'session_format', label: 'Preferred format', kind: 'select', required: true, options: ['Keynote', 'Panel', 'Talk', 'Fireside', 'Workshop'] },
      { name: 'abstract', label: 'Session abstract', kind: 'textarea', required: true, max: 2000, hint: 'What will the audience learn or take away?' },
      { name: 'previous_speaking', label: 'Previous speaking experience', kind: 'textarea', max: 1000 },
    ],
    file: { name: 'headshot', label: 'Headshot', required: false, accept: IMAGES, hint: 'JPG, PNG or WebP, up to 10 MB.' },
  },
  volunteer: {
    type: 'volunteer',
    path: '/volunteer',
    eyebrow: 'Get Involved',
    title: 'Become a Volunteer',
    intro:
      'Help deliver a well-run summit for a thousand attendees. Volunteers support registration, guests, speakers, media and logistics, and receive a briefing before the day.',
    prefix: 'VOL',
    organisationLabel: 'School or organisation',
    organisationRequired: false,
    points: [
      'A briefing session is held before the summit.',
      'Roles are assigned based on experience and availability.',
      'Selected volunteers will be contacted by the volunteer coordinator.',
    ],
    fields: [
      { name: 'state', label: 'State of residence', kind: 'select', required: true, options: NIGERIAN_STATES },
      { name: 'occupation', label: 'Occupation or course of study', kind: 'text', required: true, max: 120 },
      { name: 'availability', label: 'Availability on the day', kind: 'select', required: true, options: ['Full day', 'Morning only', 'Afternoon only'] },
      {
        name: 'preferred_role',
        label: 'Preferred role',
        kind: 'select',
        required: true,
        options: ['Registration desk', 'Ushering and guest support', 'Speaker support', 'Media and content', 'Logistics', 'Technical support'],
      },
      { name: 'experience', label: 'Relevant experience', kind: 'textarea', max: 1000 },
    ],
  },
  startup: {
    type: 'startup',
    path: '/startup-pitch',
    eyebrow: 'Get Involved',
    title: 'Startup Pitch',
    intro:
      'Early-stage founders can apply to pitch to investors, corporate partners and the wider ecosystem. Shortlisted startups will be invited to present on the day.',
    prefix: 'STP',
    organisationLabel: 'Startup name',
    organisationRequired: true,
    points: [
      'Open to early-stage startups operating in Nigeria.',
      'A pitch deck is required with your application.',
      'Shortlisted founders will be contacted by the startup programme team.',
    ],
    fields: [
      { name: 'website', label: 'Website or product link', kind: 'url', max: 300 },
      { name: 'stage', label: 'Stage', kind: 'select', required: true, options: ['Idea', 'MVP', 'Early revenue', 'Growth'] },
      { name: 'sector', label: 'Sector', kind: 'text', required: true, max: 100, hint: 'For example fintech, agritech, healthtech.' },
      { name: 'team_size', label: 'Team size', kind: 'select', required: true, options: ['1–2', '3–5', '6–10', '11–25', 'More than 25'] },
      { name: 'description', label: 'What does your startup do?', kind: 'textarea', required: true, max: 1000 },
      { name: 'problem', label: 'What problem are you solving, and for whom?', kind: 'textarea', required: true, max: 1000 },
      { name: 'traction', label: 'Traction so far', kind: 'textarea', max: 1000, hint: 'Users, revenue, pilots or partnerships.' },
    ],
    file: { name: 'pitch_deck', label: 'Pitch deck', required: true, accept: [PDF, PPTX], hint: 'PDF or PPTX, up to 10 MB.' },
  },
  media: {
    type: 'media',
    path: '/media-accreditation',
    eyebrow: 'Media',
    title: 'Media Accreditation',
    intro:
      'Journalists, photographers, videographers and creators covering the summit can apply for accreditation. Approved applicants receive access details before the event.',
    prefix: 'MED',
    organisationLabel: 'Media outlet',
    organisationRequired: true,
    points: [
      'Accreditation is reviewed by the media and communications team.',
      'A link to published work helps us process your application.',
      'Approved media receive access details by email.',
    ],
    fields: [
      { name: 'role', label: 'Role', kind: 'select', required: true, options: ['Journalist', 'Photographer', 'Videographer', 'Blogger or creator', 'Other'] },
      { name: 'outlet_url', label: 'Outlet website or portfolio', kind: 'url', required: true, max: 300 },
      { name: 'coverage_plan', label: 'Planned coverage', kind: 'textarea', required: true, max: 1000 },
    ],
    file: { name: 'press_id', label: 'Press ID or letter of assignment', required: false, accept: [PDF, ...IMAGES], hint: 'PDF or image, up to 10 MB.' },
  },
  exhibitor: {
    type: 'exhibitor',
    path: '/exhibition',
    eyebrow: 'Partners',
    title: 'Become an Exhibitor',
    intro:
      'Showcase your products and services to technology professionals, founders, investors, institutions and government. Tell us about your organisation and the partnerships team will share available options.',
    prefix: 'EXH',
    organisationLabel: 'Organisation',
    organisationRequired: true,
    points: [
      'Exhibition space is limited and allocated on review.',
      'Packages and pricing are shared directly by the partnerships team.',
      'For sponsorship packages, use the sponsorship enquiry form.',
    ],
    fields: [
      { name: 'job_title', label: 'Job title', kind: 'text', required: true, max: 120, autoComplete: 'organization-title' },
      { name: 'website', label: 'Website', kind: 'url', max: 300 },
      { name: 'industry', label: 'Industry', kind: 'text', required: true, max: 100 },
      { name: 'product_description', label: 'What would you exhibit?', kind: 'textarea', required: true, max: 1000 },
      { name: 'power_required', label: 'Do you need power at your stand?', kind: 'select', required: true, options: ['Yes', 'No', 'Not sure'] },
      { name: 'booth_needs', label: 'Other requirements', kind: 'textarea', max: 1000 },
    ],
  },
  community: {
    type: 'community',
    path: '/community-partners',
    eyebrow: 'Get Involved',
    title: 'Community Partnership',
    intro:
      'Tech communities, developer groups and student associations can partner with the summit to bring their members, co-host activities and amplify the conversation.',
    prefix: 'COM',
    organisationLabel: 'Community name',
    organisationRequired: true,
    points: [
      'Open to communities of any size across Nigeria.',
      'Tell us how your community would like to be involved.',
      'The partnerships team will follow up on every application.',
    ],
    fields: [
      { name: 'community_url', label: 'Community website or social page', kind: 'url', max: 300 },
      { name: 'members', label: 'Approximate members', kind: 'select', required: true, options: ['Fewer than 100', '100–500', '500–2,000', 'More than 2,000'] },
      { name: 'focus', label: 'Community focus', kind: 'text', required: true, max: 120 },
      { name: 'state', label: 'Primary state', kind: 'select', required: true, options: NIGERIAN_STATES },
      { name: 'proposal', label: 'How would you like to partner?', kind: 'textarea', required: true, max: 1500 },
    ],
  },
}
