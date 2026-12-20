import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import '../index.css';
import '../App.css';
import {
  clinicDescription,
  clinicName,
  clinicShortName,
  clinicStructuredData,
  pageTitle,
  siteUrl,
} from '@/lib/seo';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: pageTitle,
    template: `%s | ${clinicShortName}`,
  },
  description: clinicDescription,
  applicationName: clinicName,
  authors: [{ name: clinicName, url: siteUrl }],
  creator: clinicName,
  publisher: clinicName,
  category: 'Dentist',
  keywords: [
    'dentist in Digri',
    'best dentist Digri',
    'dental clinic Digri',
    'Dr Naeem Dental Clinic',
    'dentist near Civil Hospital Digri',
    'teeth whitening Digri',
    'dental implants Digri',
    'orthodontist Digri',
    'cosmetic dentistry Digri',
    'emergency dentist Digri',
  ],
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
  verification: {
    google: 'HdQHglxX1KNFUZiq7Y5es4o_1dGudORbKh0uE7ZBdL4',
  },
  openGraph: {
    type: 'website',
    url: '/',
    siteName: clinicName,
    locale: 'en_PK',
    title: pageTitle,
    description: clinicDescription,
  },
  twitter: {
    card: 'summary_large_image',
    title: pageTitle,
    description: clinicDescription,
  },
  formatDetection: {
    telephone: false,
    email: false,
    address: false,
  },
  other: {
    'geo.region': 'PK-SD',
    'geo.placename': 'Digri',
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#0e3051',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(clinicStructuredData).replace(/</g, '\\u003c'),
          }}
        />
        {children}
      </body>
    </html>
  );
}
