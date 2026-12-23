import type { Metadata } from 'next'
import { GeistSans } from 'geist/font/sans'
import { GeistMono } from 'geist/font/mono'
import { Footer } from '@/components/footer'
import { ThemeProvider } from '@/components/theme-provider'
import { ThemeToggle } from '@/components/theme-toggle'
import { ConsoleMessage } from '@/components/console-message'
import './globals.css'

export const metadata: Metadata = {
  title: 'DELETO | Partage sécurisé d’identifiants',
  description: 'Partage sécurisé d’identifiants, chiffrés en AES-256 dans votre navigateur',
  keywords: 'partage sécurisé, partage de mots de passe, partage d’identifiants, chiffrement AES, liens temporaires, partage de secrets, messages chiffrés, communication sécurisée, confidentialité, cybersécurité',
  openGraph: {
    title: 'DELETO | Partage sécurisé d’identifiants',
    description: 'Partage sécurisé d’identifiants, chiffrés en AES-256 dans votre navigateur',
    images: ['/SEO.png'],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'DELETO | Partage sécurisé d’identifiants',
    description: 'Partage sécurisé d’identifiants, chiffrés en AES-256 dans votre navigateur',
    images: ['/SEO.png'],
  },
  other: {
    'fc:miniapp': 'vNext',
    'fc:miniapp:name': 'DELE.TO',
    'fc:miniapp:icon': 'https://dele.to/favicon.png',
    'fc:miniapp:url': 'https://dele.to/miniapp',
    'fc:miniapp:buttonTitle': '🔒 Partager en sécurité',
    'fc:miniapp:splashImageUrl': 'https://dele.to/favicon.png',
    'fc:miniapp:splashBackgroundColor': '#f8fafc',
    'fc:miniapp:manifest': 'https://dele.to/.well-known/farcaster.json',
    'og:title': 'DELETO | Partage sécurisé d’identifiants',
    'og:description': 'Partage sécurisé d’identifiants, chiffrés en AES-256 dans votre navigateur',
    'og:image': 'https://dele.to/SEO.png',
    'twitter:card': 'summary_large_image',
    'twitter:title': 'DELETO | Partage sécurisé d’identifiants',
    'twitter:description': 'Partage sécurisé d’identifiants, chiffrés en AES-256 dans votre navigateur',
    'twitter:image': 'https://dele.to/SEO.png',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="fr" suppressHydrationWarning>
      <head />
      <body
        className={`min-h-screen flex flex-col ${GeistSans.className} ${GeistSans.variable} ${GeistMono.variable}`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <ConsoleMessage />
          <main className="flex-1">{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  )
}
