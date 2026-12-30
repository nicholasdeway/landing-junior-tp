import type { Metadata, Viewport } from 'next'
import { Inter } from 'next/font/google'
import Script from 'next/script'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Gestor de Tráfego Pago | Especialista em Google Ads & Meta Ads',
  description:
    'Transforme seu investimento em anúncios em crescimento real. Estratégias de tráfego pago focadas em gerar mais clientes, aumentar vendas e escalar negócios.',
  generator: 'v0.app',
  metadataBase: new URL('https://www.juniorsantosads.com.br'),
  openGraph: {
    images: [{ url: '/imagem-de-compartilhamento.png', width: 1200, height: 630 }],
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/imagem-de-compartilhamento.png'],
  },
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: '48x48' },
      { url: '/favicon.svg', type: 'image/svg+xml' },
      { url: '/favicon-32.png', sizes: '32x32', type: 'image/png' },
      { url: '/favicon-512.png', sizes: '512x512', type: 'image/png' },
    ],
    apple: '/favicon-180-apple.png',
  },
}

export const viewport: Viewport = {
  colorScheme: 'dark',
  themeColor: '#000000',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="pt-BR" className={`${inter.variable} bg-background`}>
      <head>
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-VNKSL7G1DC"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());

            gtag('config', 'G-VNKSL7G1DC');
          `}
        </Script>
      </head>
      <body className="antialiased font-sans">{children}</body>
    </html>
  )
}

