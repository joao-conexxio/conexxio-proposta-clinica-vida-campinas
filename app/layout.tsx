import type { Metadata, Viewport } from 'next'
import { Archivo, DM_Mono, Newsreader } from 'next/font/google'
import { buildJsonLd } from '@/content/schema'
import { asset } from '@/lib/asset'
import { site } from '@/content/lp'
import './globals.css'

/**
 * Newsreader dá o tom: uma serifa humanista, legível em corpo grande, que
 * carrega os quarenta e três anos da casa sem virar bancária. Archivo faz o
 * texto e a interface. A monoespaçada é reservada ao que é dado de verdade —
 * registro profissional, telefone, número de exame — e faz esses campos
 * lerem como saída de instrumento, não como copy.
 */
const newsreader = Newsreader({
  subsets: ['latin'],
  weight: ['400', '500'],
  style: ['normal', 'italic'],
  variable: '--f-newsreader',
  display: 'swap',
})
const archivo = Archivo({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--f-archivo',
  display: 'swap',
})
const mono = DM_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--f-mono-face',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL(site.origin),
  title: site.title,
  description: site.description,
  alternates: { canonical: site.url },
  // Proposta, não o site da clínica. Ela não pode disputar busca com o
  // endereço real nem aparecer como se fosse ele.
  robots: { index: false, follow: false, nocache: true },
  openGraph: {
    type: 'website',
    locale: 'pt_BR',
    siteName: site.nome,
    url: site.url,
    title: site.title,
    description: site.description,
  },
  icons: { icon: asset('/brand/favicon.png') },
}

export const viewport: Viewport = {
  themeColor: '#27316E',
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    // suppressHydrationWarning: o script inline abaixo acrescenta a classe `js`
    // ao <html> antes da hidratação, então o className do cliente diverge do
    // que veio do servidor. É a divergência esperada.
    <html
      lang="pt-BR"
      className={`${newsreader.variable} ${archivo.variable} ${mono.variable}`}
      suppressHydrationWarning
    >
      <head>
        {/* Marca o documento como "tem JS" antes da primeira pintura. Todo o
            CSS de reveal e o desenho do traçado estão atrás de `.js`, então
            sem JavaScript a página nasce inteira e parada, em vez de branca. */}
        <script
          dangerouslySetInnerHTML={{
            __html: "document.documentElement.classList.add('js')",
          }}
        />
        <meta name="robots" content="noindex, nofollow" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(buildJsonLd()) }}
        />
      </head>
      <body>{children}</body>
    </html>
  )
}
