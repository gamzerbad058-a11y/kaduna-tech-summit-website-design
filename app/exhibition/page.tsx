import { ApplicationPage, applicationMetadata } from '@/components/site/application-page'

export const metadata = applicationMetadata('exhibitor')

export default function Page() {
  return <ApplicationPage type="exhibitor" />
}
