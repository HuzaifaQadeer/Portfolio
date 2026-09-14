import type { Metadata } from 'next'
import { Inter, JetBrains_Mono } from 'next/font/google'
import SiteFooter from '@/components/SiteFooter'
import SiteHeader from '@/components/SiteHeader'
import { profile } from '@/content/profile'
import { siteUrl } from '@/content/site'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-jetbrains-mono',
})

// Read from profile so the headline is written in exactly one place.
const description = `${profile.headline} working on computer vision, video-generation pipelines and the APIs behind them, mostly in Python.`
const title = `${profile.name} — ${profile.headline}`

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: title,
    template: `%s — ${profile.name}`,
  },
  description,
  openGraph: {
    type: 'website',
    url: '/',
    siteName: profile.name,
    title,
    description,
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  // Browser extensions stamp attributes onto <body> before React loads (the dev
  // overlay reported data-atm-ext-installed). That is not a site bug, so the warning
  // is switched off for this one element only; its children are still checked.
  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable}`}>
      <body className="flex min-h-dvh flex-col bg-bg text-fg antialiased" suppressHydrationWarning>
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:inline-flex focus:min-h-10 focus:items-center focus:rounded-[var(--radius)] focus:bg-surface focus:px-4 focus:py-2 focus:text-sm focus:text-fg focus:shadow-[var(--panel)]"
        >
          Skip to content
        </a>

        {/*
          The depth layer: one fixed, non-interactive element painted behind the
          whole document (see .bg-layer in globals.css). It must stay a direct
          child of <body> and no ancestor may set `contain` — containment creates
          a containing block for fixed descendants and would silently re-anchor
          it to that ancestor instead of the viewport.
        */}
        <div className="bg-layer" aria-hidden="true" />

        <SiteHeader />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <SiteFooter />
      </body>
    </html>
  )
}
