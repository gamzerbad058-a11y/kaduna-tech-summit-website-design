-- Kaduna Tech Summit platform schema (editions-first).
-- Public reads are limited by RLS to published rows. All public writes go
-- through server actions using the service role after validation.

begin;

-- ---------------------------------------------------------------------------
-- Editions and settings
-- ---------------------------------------------------------------------------
create table public.editions (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  name text not null,
  short_name text not null,
  theme text,
  tagline text,
  description text,
  starts_at timestamptz not null,
  ends_at timestamptz not null,
  timezone text not null default 'Africa/Lagos',
  city text not null default 'Kaduna',
  country text not null default 'Nigeria',
  venue_name text,
  venue_address text,
  venue_map_url text,
  venue_confirmed boolean not null default false,
  phase text not null default 'prelaunch'
    check (phase in ('prelaunch', 'launch', 'event_day', 'post_event')),
  capacity integer check (capacity is null or capacity > 0),
  expected_attendance integer,
  registration_enabled boolean not null default false,
  registration_opens_at timestamptz,
  registration_closes_at timestamptz,
  is_current boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create unique index editions_single_current on public.editions (is_current) where is_current;

create table public.site_settings (
  edition_id uuid not null references public.editions(id) on delete cascade,
  key text not null,
  value jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now(),
  primary key (edition_id, key)
);

create table public.pages (
  id uuid primary key default gen_random_uuid(),
  edition_id uuid references public.editions(id) on delete cascade,
  slug text not null,
  title text not null,
  summary text,
  body text not null default '',
  status text not null default 'draft' check (status in ('draft', 'scheduled', 'published')),
  publish_at timestamptz,
  updated_at timestamptz not null default now(),
  unique (edition_id, slug)
);

-- ---------------------------------------------------------------------------
-- Programme
-- ---------------------------------------------------------------------------
create table public.tracks (
  id uuid primary key default gen_random_uuid(),
  edition_id uuid not null references public.editions(id) on delete cascade,
  slug text not null,
  title text not null,
  description text not null default '',
  icon text,
  sort_order integer not null default 0,
  is_published boolean not null default true,
  unique (edition_id, slug)
);

create table public.experiences (
  id uuid primary key default gen_random_uuid(),
  edition_id uuid not null references public.editions(id) on delete cascade,
  slug text not null,
  title text not null,
  description text not null default '',
  icon text,
  sort_order integer not null default 0,
  is_enabled boolean not null default true,
  unique (edition_id, slug)
);

create table public.stages (
  id uuid primary key default gen_random_uuid(),
  edition_id uuid not null references public.editions(id) on delete cascade,
  name text not null,
  sort_order integer not null default 0,
  is_published boolean not null default false
);

create table public.speakers (
  id uuid primary key default gen_random_uuid(),
  edition_id uuid not null references public.editions(id) on delete cascade,
  slug text not null,
  full_name text not null,
  job_title text,
  organisation text,
  country text,
  category text,
  bio text,
  photo_url text,
  linkedin_url text,
  x_url text,
  website_url text,
  is_featured boolean not null default false,
  is_published boolean not null default false,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  unique (edition_id, slug)
);

create table public.sessions (
  id uuid primary key default gen_random_uuid(),
  edition_id uuid not null references public.editions(id) on delete cascade,
  slug text not null,
  title text not null,
  description text,
  session_type text not null default 'talk' check (session_type in (
    'keynote', 'panel', 'talk', 'fireside', 'workshop', 'pitch',
    'demo', 'networking', 'break', 'ceremony')),
  track_id uuid references public.tracks(id) on delete set null,
  stage_id uuid references public.stages(id) on delete set null,
  starts_at timestamptz not null,
  ends_at timestamptz not null,
  is_featured boolean not null default false,
  is_published boolean not null default false,
  check (ends_at > starts_at),
  unique (edition_id, slug)
);

create table public.session_speakers (
  session_id uuid not null references public.sessions(id) on delete cascade,
  speaker_id uuid not null references public.speakers(id) on delete cascade,
  role text not null default 'speaker',
  sort_order integer not null default 0,
  primary key (session_id, speaker_id)
);

-- ---------------------------------------------------------------------------
-- Partners
-- ---------------------------------------------------------------------------
create table public.sponsor_tiers (
  id uuid primary key default gen_random_uuid(),
  edition_id uuid not null references public.editions(id) on delete cascade,
  slug text not null,
  name text not null,
  kind text not null default 'sponsor' check (kind in ('sponsor', 'partner')),
  rank integer not null default 0,
  unique (edition_id, slug)
);

create table public.organisations (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  logo_url text,
  website_url text,
  description text,
  created_at timestamptz not null default now()
);

create table public.sponsorships (
  id uuid primary key default gen_random_uuid(),
  edition_id uuid not null references public.editions(id) on delete cascade,
  organisation_id uuid not null references public.organisations(id) on delete cascade,
  tier_id uuid not null references public.sponsor_tiers(id) on delete restrict,
  is_published boolean not null default false,
  sort_order integer not null default 0,
  unique (edition_id, organisation_id)
);

-- ---------------------------------------------------------------------------
-- Ticketing and registration
-- ---------------------------------------------------------------------------
create table public.ticket_types (
  id uuid primary key default gen_random_uuid(),
  edition_id uuid not null references public.editions(id) on delete cascade,
  slug text not null,
  name text not null,
  description text,
  price_kobo integer not null default 0 check (price_kobo >= 0),
  currency text not null default 'NGN',
  is_paid boolean not null default false,
  is_active boolean not null default false,
  requires_approval boolean not null default false,
  invitation_only boolean not null default false,
  capacity integer check (capacity is null or capacity > 0),
  sort_order integer not null default 0,
  unique (edition_id, slug),
  check (is_paid = (price_kobo > 0))
);

create table public.registrations (
  id uuid primary key default gen_random_uuid(),
  edition_id uuid not null references public.editions(id) on delete cascade,
  ticket_type_id uuid not null references public.ticket_types(id) on delete restrict,
  reference text not null unique,
  ticket_token text not null unique,
  status text not null check (status in (
    'pending_payment', 'awaiting_approval', 'confirmed', 'waitlisted', 'cancelled')),
  full_name text not null,
  email text not null,
  phone text not null,
  gender text,
  state text not null,
  country text not null,
  organisation text,
  job_title text,
  participant_category text not null,
  interests text[] not null default '{}',
  heard_from text,
  accessibility_needs text,
  terms_accepted_at timestamptz not null,
  marketing_consent boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create unique index registrations_unique_email
  on public.registrations (edition_id, lower(email)) where status <> 'cancelled';
create index registrations_ticket_status on public.registrations (ticket_type_id, status);

create table public.payments (
  id uuid primary key default gen_random_uuid(),
  registration_id uuid not null references public.registrations(id) on delete cascade,
  provider text not null default 'paystack',
  provider_reference text not null unique,
  amount_kobo integer not null check (amount_kobo > 0),
  currency text not null default 'NGN',
  status text not null default 'initialized'
    check (status in ('initialized', 'success', 'failed', 'abandoned', 'refunded')),
  verified_at timestamptz,
  raw jsonb,
  created_at timestamptz not null default now()
);

create table public.webhook_events (
  id uuid primary key default gen_random_uuid(),
  provider text not null,
  event_id text not null,
  payload jsonb not null,
  processed_at timestamptz,
  created_at timestamptz not null default now(),
  unique (provider, event_id)
);

create table public.checkins (
  registration_id uuid primary key references public.registrations(id) on delete cascade,
  officer_id uuid references auth.users(id) on delete set null,
  checked_in_at timestamptz not null default now()
);

-- ---------------------------------------------------------------------------
-- Applications and enquiries
-- ---------------------------------------------------------------------------
create table public.application_windows (
  edition_id uuid not null references public.editions(id) on delete cascade,
  type text not null check (type in ('speaker', 'volunteer', 'startup', 'media', 'exhibitor', 'community')),
  is_open boolean not null default false,
  opens_at timestamptz,
  closes_at timestamptz,
  primary key (edition_id, type)
);

create table public.applications (
  id uuid primary key default gen_random_uuid(),
  edition_id uuid not null references public.editions(id) on delete cascade,
  type text not null check (type in ('speaker', 'volunteer', 'startup', 'media', 'exhibitor', 'community')),
  reference text not null unique,
  status text not null default 'submitted' check (status in (
    'submitted', 'under_review', 'shortlisted', 'approved', 'rejected', 'waitlisted', 'withdrawn')),
  full_name text not null,
  email text not null,
  phone text,
  organisation text,
  payload jsonb not null default '{}'::jsonb,
  file_paths text[] not null default '{}',
  reviewer_notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create unique index applications_unique_email
  on public.applications (edition_id, type, lower(email)) where status <> 'withdrawn';

create table public.sponsorship_enquiries (
  id uuid primary key default gen_random_uuid(),
  edition_id uuid not null references public.editions(id) on delete cascade,
  reference text not null unique,
  organisation text not null,
  website text,
  industry text,
  contact_name text not null,
  job_title text,
  email text not null,
  phone text not null,
  interest text not null,
  preferred_tier text,
  budget_range text,
  message text,
  status text not null default 'new' check (status in ('new', 'contacted', 'negotiating', 'won', 'lost')),
  created_at timestamptz not null default now()
);

create table public.contact_enquiries (
  id uuid primary key default gen_random_uuid(),
  edition_id uuid references public.editions(id) on delete set null,
  reference text not null unique,
  full_name text not null,
  email text not null,
  phone text,
  topic text not null,
  message text not null,
  status text not null default 'new' check (status in ('new', 'in_progress', 'resolved')),
  created_at timestamptz not null default now()
);

create table public.newsletter_subscribers (
  id uuid primary key default gen_random_uuid(),
  email text not null,
  first_name text,
  source text,
  consent_at timestamptz not null,
  unsubscribe_token text not null unique,
  unsubscribed_at timestamptz,
  created_at timestamptz not null default now()
);
create unique index newsletter_unique_email on public.newsletter_subscribers (lower(email));

-- ---------------------------------------------------------------------------
-- Content
-- ---------------------------------------------------------------------------
create table public.news_posts (
  id uuid primary key default gen_random_uuid(),
  edition_id uuid references public.editions(id) on delete set null,
  slug text not null unique,
  title text not null,
  excerpt text not null default '',
  body text not null default '',
  cover_url text,
  cover_alt text,
  category text not null default 'announcement'
    check (category in ('announcement', 'press_release', 'article')),
  author_name text,
  status text not null default 'draft' check (status in ('draft', 'scheduled', 'published')),
  published_at timestamptz,
  created_at timestamptz not null default now()
);

create table public.faqs (
  id uuid primary key default gen_random_uuid(),
  edition_id uuid not null references public.editions(id) on delete cascade,
  category text not null default 'general',
  question text not null,
  answer text not null,
  sort_order integer not null default 0,
  is_published boolean not null default true
);

create table public.media_assets (
  id uuid primary key default gen_random_uuid(),
  edition_id uuid references public.editions(id) on delete set null,
  kind text not null check (kind in ('logo', 'brand', 'flyer', 'photo', 'video', 'document')),
  title text not null,
  url text not null,
  alt text,
  is_published boolean not null default false,
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

-- ---------------------------------------------------------------------------
-- Staff, permissions and audit
-- ---------------------------------------------------------------------------
create table public.staff_profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null,
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

create table public.roles (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  name text not null,
  description text,
  is_system boolean not null default false
);

create table public.permissions (
  slug text primary key,
  description text not null
);

create table public.role_permissions (
  role_id uuid not null references public.roles(id) on delete cascade,
  permission text not null references public.permissions(slug) on delete cascade,
  primary key (role_id, permission)
);

create table public.staff_roles (
  user_id uuid not null references public.staff_profiles(id) on delete cascade,
  role_id uuid not null references public.roles(id) on delete cascade,
  primary key (user_id, role_id)
);

create table public.audit_logs (
  id bigint generated always as identity primary key,
  actor_id uuid references auth.users(id) on delete set null,
  action text not null,
  entity text not null,
  entity_id text,
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create table public.email_log (
  id bigint generated always as identity primary key,
  template text not null,
  recipient text not null,
  status text not null,
  provider_id text,
  error text,
  created_at timestamptz not null default now()
);

create table public.rate_limit_hits (
  id bigint generated always as identity primary key,
  bucket text not null,
  created_at timestamptz not null default now()
);
create index rate_limit_hits_bucket_time on public.rate_limit_hits (bucket, created_at);

-- ---------------------------------------------------------------------------
-- Functions
-- ---------------------------------------------------------------------------
create or replace function public.has_permission(perm text)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1
    from public.staff_profiles sp
    join public.staff_roles sr on sr.user_id = sp.id
    join public.role_permissions rp on rp.role_id = sr.role_id
    where sp.id = auth.uid()
      and sp.is_active
      and (rp.permission = perm or rp.permission = '*')
  );
$$;

create or replace function public.generate_reference(prefix text)
returns text
language sql
volatile
set search_path = ''
as $$
  select prefix || '-' || upper(substr(replace(gen_random_uuid()::text, '-', ''), 1, 8));
$$;

-- Atomically create a free registration: locks the ticket type so concurrent
-- submissions cannot exceed capacity, then confirms or waitlists.
create or replace function public.create_free_registration(
  p_ticket_type_id uuid,
  p_full_name text,
  p_email text,
  p_phone text,
  p_gender text,
  p_state text,
  p_country text,
  p_organisation text,
  p_job_title text,
  p_participant_category text,
  p_interests text[],
  p_heard_from text,
  p_accessibility_needs text,
  p_marketing_consent boolean
)
returns table (reference text, ticket_token text, status text)
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_ticket public.ticket_types%rowtype;
  v_edition public.editions%rowtype;
  v_taken integer;
  v_edition_taken integer;
  v_status text;
  v_reference text;
  v_token text;
begin
  select * into v_ticket from public.ticket_types where id = p_ticket_type_id for update;
  if not found or not v_ticket.is_active or v_ticket.invitation_only then
    raise exception 'ticket_unavailable';
  end if;
  if v_ticket.is_paid then
    raise exception 'ticket_requires_payment';
  end if;

  select * into v_edition from public.editions where id = v_ticket.edition_id for update;
  if not v_edition.registration_enabled
     or (v_edition.registration_opens_at is not null and now() < v_edition.registration_opens_at)
     or (v_edition.registration_closes_at is not null and now() > v_edition.registration_closes_at) then
    raise exception 'registration_closed';
  end if;

  if exists (
    select 1 from public.registrations r
    where r.edition_id = v_edition.id and lower(r.email) = lower(p_email) and r.status <> 'cancelled'
  ) then
    raise exception 'duplicate_registration';
  end if;

  select count(*) into v_taken from public.registrations r
    where r.ticket_type_id = v_ticket.id and r.status in ('confirmed', 'awaiting_approval', 'pending_payment');
  select count(*) into v_edition_taken from public.registrations r
    where r.edition_id = v_edition.id and r.status in ('confirmed', 'awaiting_approval', 'pending_payment');

  if (v_ticket.capacity is not null and v_taken >= v_ticket.capacity)
     or (v_edition.capacity is not null and v_edition_taken >= v_edition.capacity) then
    v_status := 'waitlisted';
  elsif v_ticket.requires_approval then
    v_status := 'awaiting_approval';
  else
    v_status := 'confirmed';
  end if;

  v_reference := public.generate_reference('KTS27');
  v_token := replace(gen_random_uuid()::text || gen_random_uuid()::text, '-', '');

  insert into public.registrations (
    edition_id, ticket_type_id, reference, ticket_token, status, full_name, email, phone,
    gender, state, country, organisation, job_title, participant_category, interests,
    heard_from, accessibility_needs, terms_accepted_at, marketing_consent)
  values (
    v_edition.id, v_ticket.id, v_reference, v_token, v_status, p_full_name, lower(p_email), p_phone,
    p_gender, p_state, p_country, p_organisation, p_job_title, p_participant_category,
    coalesce(p_interests, '{}'), p_heard_from, p_accessibility_needs, now(), p_marketing_consent);

  return query select v_reference, v_token, v_status;
end;
$$;

revoke execute on function public.create_free_registration(uuid, text, text, text, text, text, text, text, text, text, text[], text, text, boolean) from public, anon, authenticated;
grant execute on function public.create_free_registration(uuid, text, text, text, text, text, text, text, text, text, text[], text, text, boolean) to service_role;
revoke execute on function public.generate_reference(text) from public, anon, authenticated;
grant execute on function public.generate_reference(text) to service_role;
grant execute on function public.has_permission(text) to authenticated, service_role;

-- ---------------------------------------------------------------------------
-- Row level security
-- ---------------------------------------------------------------------------
do $$
declare t text;
begin
  foreach t in array array[
    'editions', 'site_settings', 'pages', 'tracks', 'experiences', 'stages', 'speakers',
    'sessions', 'session_speakers', 'sponsor_tiers', 'organisations', 'sponsorships',
    'ticket_types', 'registrations', 'payments', 'webhook_events', 'checkins',
    'application_windows', 'applications', 'sponsorship_enquiries', 'contact_enquiries',
    'newsletter_subscribers', 'news_posts', 'faqs', 'media_assets', 'staff_profiles',
    'roles', 'permissions', 'role_permissions', 'staff_roles', 'audit_logs', 'email_log',
    'rate_limit_hits'
  ] loop
    execute format('alter table public.%I enable row level security', t);
    execute format('revoke all on public.%I from anon, authenticated', t);
    execute format('grant all on public.%I to service_role', t);
  end loop;
end $$;

-- Public, read-only content.
grant select on public.editions, public.site_settings, public.pages, public.tracks,
  public.experiences, public.stages, public.speakers, public.sessions, public.session_speakers,
  public.sponsor_tiers, public.organisations, public.sponsorships, public.ticket_types,
  public.application_windows, public.news_posts, public.faqs, public.media_assets
  to anon, authenticated;

create policy "public read editions" on public.editions for select using (true);
create policy "public read settings" on public.site_settings for select using (true);
create policy "public read pages" on public.pages for select
  using (status = 'published' or (status = 'scheduled' and publish_at <= now()));
create policy "public read tracks" on public.tracks for select using (is_published);
create policy "public read experiences" on public.experiences for select using (is_enabled);
create policy "public read stages" on public.stages for select using (is_published);
create policy "public read speakers" on public.speakers for select using (is_published);
create policy "public read sessions" on public.sessions for select using (is_published);
create policy "public read session speakers" on public.session_speakers for select using (
  exists (select 1 from public.sessions s where s.id = session_id and s.is_published)
  and exists (select 1 from public.speakers sp where sp.id = speaker_id and sp.is_published)
);
create policy "public read tiers" on public.sponsor_tiers for select using (true);
create policy "public read sponsorships" on public.sponsorships for select using (is_published);
create policy "public read organisations" on public.organisations for select using (
  exists (select 1 from public.sponsorships s where s.organisation_id = id and s.is_published)
);
create policy "public read ticket types" on public.ticket_types for select using (is_active and not invitation_only);
create policy "public read windows" on public.application_windows for select using (true);
create policy "public read news" on public.news_posts for select
  using (status = 'published' or (status = 'scheduled' and published_at <= now()));
create policy "public read faqs" on public.faqs for select using (is_published);
create policy "public read media" on public.media_assets for select using (is_published);

-- Storage: private bucket for application uploads (CVs, photos, pitch decks, credentials).
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('applications', 'applications', false, 10485760,
  array['application/pdf', 'image/jpeg', 'image/png', 'image/webp',
        'application/vnd.openxmlformats-officedocument.presentationml.presentation'])
on conflict (id) do nothing;

commit;
