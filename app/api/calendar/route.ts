import { event } from '@/lib/site'

const toIcs = (iso: string) => new Date(iso).toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '')

export function GET() {
  const body = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Kaduna Tech Summit//KTS2027//EN',
    'BEGIN:VEVENT',
    'UID:kts2027@kadunatechsummit.com',
    `DTSTAMP:${toIcs(new Date().toISOString())}`,
    `DTSTART:${toIcs(event.startsAt)}`,
    `DTEND:${toIcs(event.endsAt)}`,
    'SUMMARY:Kaduna Tech Summit 2027',
    `DESCRIPTION:${event.tagline} ${event.url}`,
    'LOCATION:Kaduna\\, Nigeria',
    `URL:${event.url}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n')

  return new Response(body, {
    headers: {
      'Content-Type': 'text/calendar; charset=utf-8',
      'Content-Disposition': 'attachment; filename="kaduna-tech-summit-2027.ics"',
    },
  })
}
