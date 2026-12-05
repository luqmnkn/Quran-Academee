import React, { Suspense } from 'react';
import type { Metadata } from 'next';
import Script from 'next/script';
import LayoutContent from './LayoutContent';
import './globals.css';

const googleVerification =
  process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION ||
  process.env.GOOGLE_SITE_VERIFICATION;

const bingVerification =
  process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION ||
  process.env.BING_SITE_VERIFICATION;

export const metadata: Metadata = {
  title: {
    default: 'Online Quran Classes for Kids & Adults | Quran Academee',
    template: '%s | Quran Academee',
  },
  description:
    'Online Islamic education & 1-on-1 Quran reading with certified Quran & Tajweed teachers for kids, teens, and adults worldwide. Book a free trial class.',
  keywords: [
    'online Islamic education',
    'online quran reading',
    'online quran teacher',
    'quran academy',
    'quran teacher',
    'tajweed teacher',
    'basics of islam',
    'islamic courses for teens',
    'online Quran classes',
    'Quran Academee',
    'learn Quran online',
    'female Quran teacher',
    'online Hifz program',
  ],
  // Base URL ensures all relative Open Graph image paths resolve correctly
  metadataBase: new URL('https://www.quranacademee.com'),

  // Self-referencing canonical tag for the root
  alternates: {
    canonical: 'https://www.quranacademee.com',
  },

  openGraph: {
    title: 'Online Quran Classes for Kids & Adults | Quran Academee',
    description:
      'Online Islamic education & 1-on-1 Quran reading with certified Quran & Tajweed teachers for kids, teens, and adults worldwide. Book a free trial class.',
    url: 'https://www.quranacademee.com',
    siteName: 'Quran Academee',
    images: [
      {
        url: '/images/link.png',
        width: 1200,
        height: 630,
        alt: 'Quran Academee — Online Quran Academy & Islamic Education',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Online Quran Classes for Kids & Adults | Quran Academee',
    description:
      'Online Islamic education & 1-on-1 Quran reading with certified Quran & Tajweed teachers for kids, teens, and adults worldwide. Book a free trial class.',
    images: [
      {
        url: '/images/link.png',
        alt: 'Quran Academee — Online Quran Academy & Islamic Education',
      },
    ],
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
  category: 'education',
  verification: {
    ...(googleVerification ? { google: googleVerification } : {}),
    ...(bingVerification
      ? {
          other: {
            'msvalidate.01': bingVerification,
          },
        }
      : {}),
  },
};

const organizationAndWebsiteSchema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'EducationalOrganization',
      '@id': 'https://www.quranacademee.com/#organization',
      name: 'Quran Academee',
      alternateName: 'Quran Academee Online Quran Academy',
      url: 'https://www.quranacademee.com',
      logo: 'https://www.quranacademee.com/images/favicon.png',
      image: 'https://www.quranacademee.com/images/link.png',
      description:
        'An international online Quran academy offering online Islamic education, 1-on-1 online Quran reading, Tajweed, Hifz, basics of Islam, and Islamic courses for kids, teens, and adults under scholarly supervision.',
      email: 'contact@quranacademee.com',
      telephone: '+923702680670',
      contactPoint: {
        '@type': 'ContactPoint',
        telephone: '+923702680670',
        email: 'contact@quranacademee.com',
        contactType: 'admissions',
        availableLanguage: ['English', 'Arabic', 'Urdu'],
      },
      areaServed: [
        'Worldwide',
        'United States',
        'United Kingdom',
        'Canada',
        'Australia',
      ],
      sameAs: [
        'https://www.facebook.com/quranacademee1',
        'https://www.instagram.com/quranacademee/',
        'https://www.youtube.com/@quranacademee',
        'https://www.linkedin.com/company/quran-academee',
        'https://www.tiktok.com/@quranacademee',
        'https://www.reddit.com/user/quranacademee',
      ],
      knowsAbout: [
        'Online Islamic Education',
        'Online Quran Reading',
        'Tajweed Rules',
        'Quran Memorization (Hifz)',
        'Basics of Islam',
        'Islamic Courses for Teens',
        'Quranic Arabic',
        'Conversational Arabic',
        'Masnoon Duas',
        'Alqaida Almadania',
      ],
      audience: {
        '@type': 'EducationalAudience',
        educationalRole: 'student',
        audienceType: ['Kids', 'Teens', 'Adults', 'Beginners'],
      },
      priceRange: '$$',
    },
    {
      '@type': 'WebSite',
      '@id': 'https://www.quranacademee.com/#website',
      url: 'https://www.quranacademee.com',
      name: 'Quran Academee',
      description:
        'International online Quran academy providing live 1-on-1 online Quran reading, Tajweed teachers, Hifz, and Islamic education courses for kids, teens, and adults.',
      inLanguage: 'en-US',
      publisher: {
        '@id': 'https://www.quranacademee.com/#organization',
      },
    },
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        {/* Structured Data: EducationalOrganization & WebSite Schema */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationAndWebsiteSchema).replace(/</g, '\\u003c'),
          }}
        />
        {/* Google tag (gtag.js) */}
        <Script
          async
          src="https://www.googletagmanager.com/gtag/js?id=G-T1HV73Q5RN"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());

            gtag('config', 'G-T1HV73Q5RN', {
              send_page_view: true
            });
          `}
        </Script>
        <link rel="icon" href="/images/favicon.png" type="image/png" sizes="any" />
        <link rel="shortcut icon" href="/images/favicon.png" type="image/png" />
        <link rel="apple-touch-icon" href="/images/favicon.png" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="dns-prefetch" href="https://fonts.cdnfonts.com" />
        <link rel="dns-prefetch" href="https://www.googletagmanager.com" />
        <link rel="dns-prefetch" href="https://www.google-analytics.com" />
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Courgette&family=Inter:wght@300;400;500;600;700&family=Rubik:wght@300;400;500;600;700;800;900&display=swap" />
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@24,400,0,0&display=swap" />
        <link rel="stylesheet" href="https://fonts.cdnfonts.com/css/sf-pro-display" />
      </head>
      <body className="relative min-h-screen font-sans antialiased text-gray-950 bg-gray-50/50">
        <Suspense fallback={<main>{children}</main>}>
          <LayoutContent>{children}</LayoutContent>
        </Suspense>
      </body>
    </html>
  );
}