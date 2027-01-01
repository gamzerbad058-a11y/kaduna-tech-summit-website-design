import { ApplicationPage, applicationMetadata } from '@/components/site/application-page'

export const metadata = applicationMetadata('startup')

export default function Page() {
  return <ApplicationPage type="startup" />
}
