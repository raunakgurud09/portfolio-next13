import '@/styles/globals.css'

import type { Metadata } from 'next'

import { siteConfig } from '@/config/site'

import { Inter } from 'next/font/google'

const inter = Inter({ subsets: ['latin'] })

import Footer from '@/components/footer'
import ThemeProviders from '../components/theme-provider'
import TrainOnLine from '@/components/train-on-line'


export const metadata: Metadata = {
  title: {
    default: siteConfig.name,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  keywords: [
    "Next.js",
    "React",
    "Tailwind CSS",
    "Server Components",
    "Radix UI",
  ],
  authors: [
    {
      name: "Raunak Gurud",
      url: "https://raunakgurud.com",
    },
  ],
  creator: "raunakgurud",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "white" },
    { media: "(prefers-color-scheme: dark)", color: "black" },
  ],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteConfig.url,
    title: siteConfig.name,
    description: siteConfig.description,
    siteName: siteConfig.name,
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.name,
    description: siteConfig.description,
    images: [`${siteConfig.url}/og.jpg`],
    creator: "@raunakgurud",
  },
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon-16x16.png",
    apple: "/apple-touch-icon.png",
  },
  manifest: `${siteConfig.url}/site.webmanifest`,
}


export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html
      suppressHydrationWarning
      className={` scroll-smooth`}
      lang="en"
    >
      <body>
        <ThemeProviders>
          {/* Single left-edge guide line */}
          <div className="fixed inset-y-0 left-1/2 -translate-x-1/2 w-full md:w-[768px] border-l border-white/[0.15] pointer-events-none z-0" aria-hidden="true" />
          <TrainOnLine />
          {children}
          <Footer />
        </ThemeProviders>
      </body>
    </html>
  )
}
