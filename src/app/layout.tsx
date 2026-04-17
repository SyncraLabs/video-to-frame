import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import CookieConsent from '@/components/ads/CookieConsent';

const ADSENSE_CLIENT_ID = process.env.NEXT_PUBLIC_ADSENSE_CLIENT_ID;

const inter = Inter({ subsets: ['latin'] });

const BASE_URL = process.env.NEXT_PUBLIC_APP_URL || 'https://videotoframe.es';

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  title: {
    default: 'Video to Frame - Extractor de Fotogramas Online Gratis',
    template: '%s | Video to Frame',
  },
  description:
    'Extrae fotogramas de cualquier video gratis. Soporta MP4, MOV, AVI, WebM. Descarga en PNG o JPEG. 100% en tu navegador, sin subir archivos.',
  keywords: [
    'extractor de fotogramas',
    'video a imagen',
    'extraer frames de video',
    'video to frame',
    'capturar fotogramas',
    'descargar fotogramas',
    'video a png',
    'video a jpeg',
    'extraer frames mp4',
    'herramienta de video online',
  ],
  authors: [{ name: 'Rodri' }],
  creator: 'Rodri',
  openGraph: {
    type: 'website',
    locale: 'es_ES',
    url: BASE_URL,
    siteName: 'Video to Frame',
    title: 'Video to Frame - Extractor de Fotogramas Online Gratis',
    description:
      'Extrae fotogramas de cualquier video gratis. Soporta MP4, MOV, AVI, WebM. Descarga en PNG o JPEG. Procesamiento 100% en tu navegador.',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Video to Frame - Extractor de Fotogramas',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Video to Frame - Extractor de Fotogramas Online Gratis',
    description:
      'Extrae fotogramas de cualquier video gratis. 100% en tu navegador.',
    images: ['/og-image.png'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  icons: {
    icon: [
      { url: '/icon.svg', type: 'image/svg+xml' },
      { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
      { url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
    ],
    shortcut: '/favicon.ico',
    apple: '/apple-touch-icon.png',
  },
  manifest: '/site.webmanifest',
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      '@id': `${BASE_URL}/#website`,
      url: BASE_URL,
      name: 'Video to Frame',
      description: 'Extractor de Fotogramas Online Gratis',
      inLanguage: 'es',
    },
    {
      '@type': 'SoftwareApplication',
      '@id': `${BASE_URL}/#app`,
      name: 'Video to Frame',
      description:
        'Herramienta gratuita para extraer fotogramas de cualquier video. Soporta MP4, MOV, AVI, WebM. Descarga en PNG o JPEG.',
      url: `${BASE_URL}/app`,
      applicationCategory: 'MultimediaApplication',
      operatingSystem: 'Web',
      offers: {
        '@type': 'Offer',
        price: '0',
        priceCurrency: 'USD',
      },
      featureList: [
        'Extraccion de fotogramas configurable por FPS',
        'Soporte MP4, MOV, AVI, WebM, MKV',
        'Descarga individual o en lote ZIP',
        'Formato PNG y JPEG con control de calidad',
        'Procesamiento 100% local en navegador',
        'Seleccion por rango temporal',
      ],
    },
    {
      '@type': 'Organization',
      '@id': `${BASE_URL}/#organization`,
      name: 'Video to Frame',
      url: BASE_URL,
      logo: `${BASE_URL}/logo.svg`,
    },
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <head>
        {ADSENSE_CLIENT_ID && (
          <script
            async
            src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADSENSE_CLIENT_ID}`}
            crossOrigin="anonymous"
          />
        )}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className={inter.className}>
        {children}
        <CookieConsent />
      </body>
    </html>
  );
}
