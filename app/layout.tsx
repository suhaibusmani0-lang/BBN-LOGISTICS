import type { Metadata, Viewport } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import FloatingContact from '@/components/FloatingContact';

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
});

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL('https://bbnlogistics.com'),
  title: {
    default: 'BBN Logistics & Consultancy | Global Freight & Customs Clearing Agents in India',
    template: '%s | BBN Logistics & Consultancy',
  },
  description:
    'Leading Freight Forwarding, Customs Clearance (CHA), and DGFT compliance experts in India. Streamlining global trade, imports, and exports with one unified workflow.',
  keywords: [
    'freight forwarder India',
    'customs clearance agent India',
    'CHA services Mumbai',
    'DGFT consultant',
    'IEC registration consultant',
    'AEO certification consultant India',
    'MOOWR consultant',
    'logistics company in India',
    'supply chain solutions',
    'global trade partner',
  ],
  authors: [{ name: 'BBN Logistics & Consultancy' }],
  creator: 'BBN Logistics & Consultancy',
  publisher: 'BBN Logistics & Consultancy',
  alternates: { 
    canonical: 'https://bbnlogistics.com',
    languages: {
      'en-IN': 'https://bbnlogistics.com',
      'en-US': 'https://bbnlogistics.com/en-us'
    }
  },
  openGraph: {
    title: 'BBN Logistics & Consultancy | Freight & Customs Experts',
    description:
      'One team for freight forwarding, customs clearance and DGFT trade compliance. Connect your global supply chain today.',
    url: 'https://bbnlogistics.com',
    siteName: 'BBN Logistics & Consultancy',
    type: 'website',
    locale: 'en_IN',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'BBN Logistics & Consultancy - Global Trade Partner',
      }
    ]
  },
  twitter: {
    card: 'summary_large_image',
    title: 'BBN Logistics & Consultancy | Freight & Customs Experts',
    description:
      'Seamless Freight forwarding, customs clearance and DGFT trade compliance.',
    images: ['/og-image.jpg'],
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
    }
  },
  verification: {
    google: 'google-site-verification-code', // Replace with real code
  },
  other: {
    'geo.region': 'IN-HR',
    'geo.placename': 'Mahendragarh, Haryana',
    'geo.position': '28.2731;76.1506',
    'ICBM': '28.2731, 76.1506',
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const ld = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'LogisticsService',
        '@id': 'https://bbnlogistics.com/#logistics',
        name: 'BBN Freight Forwarding & Logistics',
        description: 'Global freight forwarding, ocean freight, and air freight services from India to worldwide destinations.',
        areaServed: {
          '@type': 'Country',
          name: 'India'
        },
        provider: {
          '@id': 'https://bbnlogistics.com/#organization'
        }
      },
      {
        '@type': 'LocalBusiness',
        '@id': 'https://bbnlogistics.com/#organization',
        name: 'BBN Logistics and Consultancy',
        legalName: 'BBN Logistics',
        taxID: '06AUTPC9435C1ZK',
        url: 'https://bbnlogistics.com',
        logo: 'https://bbnlogistics.com/logo.png',
        image: 'https://bbnlogistics.com/og-image.jpg',
        email: 'kailash@bbnlogistics.com',
        telephone: '+91 96549 69666',
        priceRange: '$$',
        sameAs: [
          'https://www.linkedin.com/company/bbn-logistics-consulting/',
          'https://www.instagram.com/bbnlogisticsconsulting/',
        ],
        address: {
          '@type': 'PostalAddress',
          streetAddress: '1, Jailab Khorma Road, near Baba Bhaiyan Mandir, Jailab',
          addressLocality: 'Mahendragarh',
          addressRegion: 'Haryana',
          postalCode: '123001',
          addressCountry: 'IN',
        },
        geo: {
          '@type': 'GeoCoordinates',
          latitude: 28.2731,
          longitude: 76.1506
        },
        openingHoursSpecification: [
          {
            '@type': 'OpeningHoursSpecification',
            dayOfWeek: [
              'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'
            ],
            opens: '09:00',
            closes: '18:00'
          }
        ]
      }
    ]
  };

  return (
    <html lang="en" className={inter.variable}>
      <body className={inter.className}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }}
        />
        <Header />
        {children}
        <Footer />
        <FloatingContact />
      </body>
    </html>
  );
}
