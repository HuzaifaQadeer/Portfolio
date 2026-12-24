import Link from 'next/link'
import { profile } from '@/content/profile'

export default function SiteFooter() {
  return (
    <footer className="bg-bg text-muted">
      <div className="wrap flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-t border-line py-8 text-[0.9375rem]">
        <p>
          {profile.name}, {new Date().getFullYear()}
        </p>
        <Link href="/credits" className="link inline-flex min-h-11 items-center">
          Credits for the films
        </Link>
      </div>
    </footer>
  )
}
