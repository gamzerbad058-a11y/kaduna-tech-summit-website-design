import { ApplicationPage, applicationMetadata } from '@/components/site/application-page'

export const metadata = applicationMetadata('media')

export default function Page() {
  return <ApplicationPage type="media" />
}
