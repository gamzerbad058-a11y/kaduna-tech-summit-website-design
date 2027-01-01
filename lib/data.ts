import 'server-only'
import { cache } from 'react'
import { publicDb } from '@/lib/supabase/public'

export type Edition = {
  id: string
  slug: string
  name: string
  short_name: string
  theme: string | null
  tagline: string | null
  description: string | null
  starts_at: string
  ends_at: string
  city: string
  country: string
  venue_name: string | null
  venue_address: string | null
  venue_map_url: string | null
  venue_confirmed: boolean
  phase: 'prelaunch' | 'launch' | 'event_day' | 'post_event'
  capacity: number | null
  expected_attendance: number | null
  registration_enabled: boolean
  registration_opens_at: string | null
  registration_closes_at: string | null
}

export type Track = { id: string; slug: string; title: string; description: string }
export type Experience = { slug: string; title: string; description: string; icon: string | null }
export type Faq = { id: string; category: string; question: string; answer: string }

export type Speaker = {
  id: string
  slug: string
  full_name: string
  job_title: string | null
  organisation: string | null
  country: string | null
  category: string | null
  bio: string | null
  photo_url: string | null
  linkedin_url: string | null
  x_url: string | null
  website_url: string | null
  is_featured: boolean
}

export type SessionSpeaker = { role: string; speaker: Pick<Speaker, 'slug' | 'full_name' | 'job_title' | 'organisation' | 'photo_url'> | null }

export type Session = {
  id: string
  slug: string
  title: string
  description: string | null
  session_type: string
  starts_at: string
  ends_at: string
  is_featured: boolean
  track: { slug: string; title: string } | null
  stage: { name: string } | null
  session_speakers: SessionSpeaker[]
}

export type Sponsorship = {
  tier: { slug: string; name: string; kind: 'sponsor' | 'partner'; rank: number } | null
  organisation: { name: string; logo_url: string | null; website_url: string | null } | null
}

export type SponsorTier = { slug: string; name: string; kind: 'sponsor' | 'partner'; rank: number }

export type NewsPost = {
  slug: string
  title: string
  excerpt: string
  body: string
  cover_url: string | null
  cover_alt: string | null
  category: string
  author_name: string | null
  published_at: string | null
}

export type TicketType = {
  id: string
  slug: string
  name: string
  description: string | null
  price_kobo: number
  is_paid: boolean
  requires_approval: boolean
  capacity: number | null
}

export type ApplicationType = 'speaker' | 'volunteer' | 'startup' | 'media' | 'exhibitor' | 'community'
export type ApplicationWindow = { type: ApplicationType; is_open: boolean; opens_at: string | null; closes_at: string | null }

function report(scope: string, error: { message: string } | null) {
  if (error) console.error(`[data] ${scope}:`, error.message)
}

export const getEdition = cache(async (): Promise<Edition> => {
  const { data, error } = await publicDb()
    .from('editions')
    .select(
      'id, slug, name, short_name, theme, tagline, description, starts_at, ends_at, city, country, venue_name, venue_address, venue_map_url, venue_confirmed, phase, capacity, expected_attendance, registration_enabled, registration_opens_at, registration_closes_at',
    )
    .eq('is_current', true)
    .maybeSingle()
  report('edition', error)
  if (!data) throw new Error('No current edition is configured.')
  return data as Edition
})

export const getSettings = cache(async () => {
  const edition = await getEdition()
  const { data, error } = await publicDb().from('site_settings').select('key, value').eq('edition_id', edition.id)
  report('settings', error)
  return Object.fromEntries((data ?? []).map((row) => [row.key, row.value])) as Record<string, Record<string, unknown>>
})

export async function getHomepageSections() {
  const settings = await getSettings()
  const sections = (settings.homepage_sections ?? {}) as Record<string, boolean>
  return (key: string) => sections[key] !== false
}

export const getTracks = cache(async (): Promise<Track[]> => {
  const edition = await getEdition()
  const { data, error } = await publicDb()
    .from('tracks')
    .select('id, slug, title, description')
    .eq('edition_id', edition.id)
    .order('sort_order')
  report('tracks', error)
  return (data ?? []) as Track[]
})

export const getExperiences = cache(async (): Promise<Experience[]> => {
  const edition = await getEdition()
  const { data, error } = await publicDb()
    .from('experiences')
    .select('slug, title, description, icon')
    .eq('edition_id', edition.id)
    .order('sort_order')
  report('experiences', error)
  return (data ?? []) as Experience[]
})

export const getFaqs = cache(async (): Promise<Faq[]> => {
  const edition = await getEdition()
  const { data, error } = await publicDb()
    .from('faqs')
    .select('id, category, question, answer')
    .eq('edition_id', edition.id)
    .order('sort_order')
  report('faqs', error)
  return (data ?? []) as Faq[]
})

const speakerColumns =
  'id, slug, full_name, job_title, organisation, country, category, bio, photo_url, linkedin_url, x_url, website_url, is_featured'

export const getSpeakers = cache(async (): Promise<Speaker[]> => {
  const edition = await getEdition()
  const { data, error } = await publicDb()
    .from('speakers')
    .select(speakerColumns)
    .eq('edition_id', edition.id)
    .order('sort_order')
    .order('full_name')
  report('speakers', error)
  return (data ?? []) as Speaker[]
})

export async function getSpeaker(slug: string) {
  const edition = await getEdition()
  const { data, error } = await publicDb()
    .from('speakers')
    .select(speakerColumns)
    .eq('edition_id', edition.id)
    .eq('slug', slug)
    .maybeSingle()
  report('speaker', error)
  return data as Speaker | null
}

const sessionColumns =
  'id, slug, title, description, session_type, starts_at, ends_at, is_featured, track:tracks(slug, title), stage:stages(name), session_speakers(role, sort_order, speaker:speakers(slug, full_name, job_title, organisation, photo_url))'

export const getSessions = cache(async (): Promise<Session[]> => {
  const edition = await getEdition()
  const { data, error } = await publicDb()
    .from('sessions')
    .select(sessionColumns)
    .eq('edition_id', edition.id)
    .order('starts_at')
  report('sessions', error)
  return (data ?? []) as unknown as Session[]
})

export async function getSession(slug: string) {
  const edition = await getEdition()
  const { data, error } = await publicDb()
    .from('sessions')
    .select(sessionColumns)
    .eq('edition_id', edition.id)
    .eq('slug', slug)
    .maybeSingle()
  report('session', error)
  return data as unknown as Session | null
}

export const getSponsorTiers = cache(async (): Promise<SponsorTier[]> => {
  const edition = await getEdition()
  const { data, error } = await publicDb()
    .from('sponsor_tiers')
    .select('slug, name, kind, rank')
    .eq('edition_id', edition.id)
    .order('rank')
  report('tiers', error)
  return (data ?? []) as SponsorTier[]
})

export const getSponsorships = cache(async (): Promise<Sponsorship[]> => {
  const edition = await getEdition()
  const { data, error } = await publicDb()
    .from('sponsorships')
    .select('sort_order, tier:sponsor_tiers(slug, name, kind, rank), organisation:organisations(name, logo_url, website_url)')
    .eq('edition_id', edition.id)
    .order('sort_order')
  report('sponsorships', error)
  return ((data ?? []) as unknown as Sponsorship[]).filter((s) => s.tier && s.organisation)
})

const newsColumns = 'slug, title, excerpt, body, cover_url, cover_alt, category, author_name, published_at'

export async function getNews(limit?: number): Promise<NewsPost[]> {
  let query = publicDb().from('news_posts').select(newsColumns).order('published_at', { ascending: false })
  if (limit) query = query.limit(limit)
  const { data, error } = await query
  report('news', error)
  return (data ?? []) as NewsPost[]
}

export async function getNewsPost(slug: string) {
  const { data, error } = await publicDb().from('news_posts').select(newsColumns).eq('slug', slug).maybeSingle()
  report('news post', error)
  return data as NewsPost | null
}

export const getTicketTypes = cache(async (): Promise<TicketType[]> => {
  const edition = await getEdition()
  const { data, error } = await publicDb()
    .from('ticket_types')
    .select('id, slug, name, description, price_kobo, is_paid, requires_approval, capacity')
    .eq('edition_id', edition.id)
    .order('sort_order')
  report('ticket types', error)
  return (data ?? []) as TicketType[]
})

export const getApplicationWindows = cache(async (): Promise<ApplicationWindow[]> => {
  const edition = await getEdition()
  const { data, error } = await publicDb()
    .from('application_windows')
    .select('type, is_open, opens_at, closes_at')
    .eq('edition_id', edition.id)
  report('application windows', error)
  return (data ?? []) as ApplicationWindow[]
})

export function isWindowOpen(window: ApplicationWindow | undefined, now = new Date()) {
  if (!window?.is_open) return false
  if (window.opens_at && now < new Date(window.opens_at)) return false
  if (window.closes_at && now > new Date(window.closes_at)) return false
  return true
}

export function isRegistrationOpen(edition: Edition, now = new Date()) {
  if (!edition.registration_enabled) return false
  if (edition.registration_opens_at && now < new Date(edition.registration_opens_at)) return false
  if (edition.registration_closes_at && now > new Date(edition.registration_closes_at)) return false
  return true
}
