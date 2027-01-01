import { ApplicationPage, applicationMetadata } from '@/components/site/application-page'

export const metadata = applicationMetadata('speaker')

export default function Page() {
  return <ApplicationPage type="speaker" />
}
