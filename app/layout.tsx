import '@/styles/globals.css'

import type { Metadata, Viewport } from 'next'

import { siteConfig } from '@/config/site'

import { Inter } from 'next/font/google'

const inter = Inter({ subsets: ['latin'] })

import Footer from '@/components/footer'
import ThemeProviders from '../components/theme-provider'


export const metadata: Metadata = {
  title: {
    default: siteConfig.name,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  keywords: ["Raunak Gurud", "software engineer", "TypeScript", "distributed systems", "Iden", "Voyager 1"],
  authors: [
    {
      name: "Raunak Gurud",
      url: "https://raunakgurud.vercel.app",
    },
  ],
  creator: "raunakgurud",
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


export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "white" },
    { media: "(prefers-color-scheme: dark)", color: "black" },
  ],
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
      data-scroll-behavior="smooth"
    >
      <body className={`${inter.className} antialiased`}>
        <ThemeProviders>
          {/* Clips the Voyager model's bleed at the viewport edge without creating a scroll container */}
          <div className="overflow-x-clip">
            {children}
            <Footer />
          </div>
        </ThemeProviders>
      </body>
    </html>
  )
}
