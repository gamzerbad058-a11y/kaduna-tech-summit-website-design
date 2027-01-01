import { ApplicationPage, applicationMetadata } from '@/components/site/application-page'

export const metadata = applicationMetadata('volunteer')

export default function Page() {
  return <ApplicationPage type="volunteer" />
}
