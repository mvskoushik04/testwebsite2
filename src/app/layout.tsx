import type { Metadata, Viewport } from 'next';
import { Inter, Fraunces } from 'next/font/google';
import Script from 'next/script';
import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import TopBar from '@/components/TopBar';
import { SITE } from '@/lib/site';
import WhatsAppButton from '@/components/WhatsAppButton';
import CallButton from '@/components/CallButton'; // Add this import

const inter = Inter({ subsets: ['latin'], variable: '--font-inter', display: 'swap' });
const fraunces = Fraunces({ subsets: ['latin'], variable: '--font-fraunces', display: 'swap' });

export const viewport: Viewport = {
  themeColor: '#0c7468',
  width: 'device-width',
  initialScale: 1
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: `${SITE.name} — Best School in Gajularamaram, Hyderabad`,
    template: `%s | ${SITE.name}`
  },
  description: SITE.description,
  keywords: [...SITE.keywords],
  applicationName: SITE.name,
  authors: [{ name: SITE.name, url: SITE.url }],
  creator: SITE.name,
  publisher: SITE.name,
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    locale: SITE.locale,
    url: SITE.url,
    title: `${SITE.name} — Best School in Gajularamaram, Hyderabad`,
    description: SITE.description,
    siteName: SITE.name,
    images: [{ url: '/og-image.jpg', width: 1200, height: 630, alt: SITE.name }]
  },
  twitter: {
    card: 'summary_large_image',
    title: SITE.name,
    description: SITE.description,
    images: ['/og-image.jpg']
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 }
  },
  verification: {
    google: 'REPLACE_WITH_GOOGLE_SEARCH_CONSOLE_TOKEN'
  },
  category: 'education'
};

const schoolJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'School',
  name: SITE.name,
  description: SITE.description,
  url: SITE.url,
  telephone: SITE.phone,
  email: SITE.email,
  logo: `${SITE.url}/logo.svg`,
  image: `${SITE.url}/og-image.jpg`,
  address: {
    '@type': 'PostalAddress',
    streetAddress: SITE.address.street,
    addressLocality: SITE.address.locality,
    addressRegion: SITE.address.region,
    postalCode: SITE.address.postalCode,
    addressCountry: SITE.address.country
  },
  geo: { '@type': 'GeoCoordinates', latitude: 17.5265, longitude: 78.4378 },
  areaServed: ['Gajularamaram', 'Hyderabad', 'Telangana'],
  sameAs: [
    'https://www.facebook.com/',
    'https://www.instagram.com/',
    'https://www.youtube.com/',
    'https://www.linkedin.com/'
  ]
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${fraunces.variable}`}>
      <body>
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded focus:bg-white focus:px-3 focus:py-2 focus:text-brand-800 focus:shadow">Skip to content</a>
        <TopBar />
        <Navbar />
        <main id="main">{children}</main>
        <Footer />
        <CallButton />     {/* Add this - order matters for positioning */}
        <WhatsAppButton />  {/* Keep WhatsApp last so it's at the bottom */}
        <Script id="school-jsonld" type="application/ld+json" strategy="afterInteractive" dangerouslySetInnerHTML={{ __html: JSON.stringify(schoolJsonLd) }} />
      </body>
    </html>
  );
}