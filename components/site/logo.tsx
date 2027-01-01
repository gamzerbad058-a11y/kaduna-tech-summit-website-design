import Image from 'next/image'
import Link from 'next/link'
import { cn } from '@/lib/utils'

type LogoProps = {
  variant?: 'full-colour' | 'reverse'
  className?: string
  priority?: boolean
}

export function Logo({ variant = 'full-colour', className, priority }: LogoProps) {
  return (
    <Link href="/" className={cn('inline-flex shrink-0 items-center', className)}>
      <Image
        src={variant === 'reverse' ? '/brand/kts-logo-reverse.svg' : '/brand/kts-logo.svg'}
        alt="Kaduna Tech Summit 2027 — home"
        width={1790}
        height={592}
        priority={priority}
        className="h-full w-auto"
      />
    </Link>
  )
}
