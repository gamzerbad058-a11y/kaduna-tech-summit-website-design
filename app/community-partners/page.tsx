import { ApplicationPage, applicationMetadata } from '@/components/site/application-page'

export const metadata = applicationMetadata('community')

export default function Page() {
  return <ApplicationPage type="community" />
}
