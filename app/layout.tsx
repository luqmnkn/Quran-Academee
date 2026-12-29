import React, { Suspense } from 'react';
import type { Metadata } from 'next';
import Script from 'next/script';
import LayoutContent from './LayoutContent';
import { COURSES_DATA } from '@/lib/coursesData';
import {
  DEFAULT_OG_IMAGE_ALT,
  DEFAULT_OG_IMAGE_PATH,
  DEFAULT_OG_IMAGE_SIZE,
  ORGANIZATION_ID,
  SITE_NAME,
  SITE_URL,
  TARGET_KEYWORDS,
  WEBSITE_ID,
  serializeJsonLd,
} from '@/lib/seo';
import './globals.css';

const googleVerification =
  process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION ||
  process.env.GOOGLE_SITE_VERIFICATION;

const bingVerification =
  process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION ||
  process.env.BING_SITE_VERIFICATION;

const DEFAULT_DESCRIPTION =
  'Online Islamic education & 1-on-1 Quran reading with certified Quran & Tajweed teachers for kids, teens & adults. 3-day free trial.';

export const metadata: Metadata = {
  title: {
    default: 'Online Quran Classes & Islamic Education | Quran Academee',
    template: '%s | Quran Academee',
  },
  description: DEFAULT_DESCRIPTION,
  applicationName: SITE_NAME,
  authors: [{ name: SITE_NAME, url: SITE_URL }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  referrer: 'origin-when-cross-origin',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  keywords: [
    ...TARGET_KEYWORDS,
    'online Quran classes',
    'Quran Academee',
    'learn Quran online',
    'female Quran teacher',
    'online Hifz program',
  ],
  // Base URL ensures all relative Open Graph and Twitter image paths resolve correctly
  metadataBase: new URL(SITE_URL),

  openGraph: {
    title: 'Online Quran Classes & Islamic Education | Quran Academee',
    description: DEFAULT_DESCRIPTION,
    url: SITE_URL,
    siteName: SITE_NAME,
    images: [
      {
        url: DEFAULT_OG_IMAGE_PATH,
        width: DEFAULT_OG_IMAGE_SIZE.width,
        height: DEFAULT_OG_IMAGE_SIZE.height,
        alt: DEFAULT_OG_IMAGE_ALT,
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Online Quran Classes & Islamic Education | Quran Academee',
    description: DEFAULT_DESCRIPTION,
    images: [
      {
        url: DEFAULT_OG_IMAGE_PATH,
        alt: DEFAULT_OG_IMAGE_ALT,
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
      '@id': ORGANIZATION_ID,
      name: SITE_NAME,
      alternateName: 'Quran Academee Online Quran Academy',
      url: SITE_URL,
      logo: {
        '@type': 'ImageObject',
        '@id': `${SITE_URL}/#logo`,
        url: `${SITE_URL}/images/favicon.png`,
        contentUrl: `${SITE_URL}/images/favicon.png`,
        width: 500,
        height: 500,
        caption: SITE_NAME,
      },
      image: {
        '@type': 'ImageObject',
        url: `${SITE_URL}/images/link.png`,
        width: 500,
        height: 500,
        caption: DEFAULT_OG_IMAGE_ALT,
      },
      description:
        'An international online Quran academy offering online Islamic education, 1-on-1 online Quran reading with certified Quran and Tajweed teachers, Hifz memorization, basics of Islam, and Islamic courses for teens, kids, and adults under scholarly supervision.',
      slogan: 'Recite with Beauty, Understand with Depth, Live with Purpose',
      email: 'contact@quranacademee.com',
      telephone: '+923702680670',
      contactPoint: {
        '@type': 'ContactPoint',
        telephone: '+923702680670',
        email: 'contact@quranacademee.com',
        contactType: 'admissions',
        areaServed: 'Worldwide',
        availableLanguage: ['English', 'Arabic', 'Urdu'],
      },
      areaServed: [
        { '@type': 'Country', name: 'United States' },
        { '@type': 'Country', name: 'United Kingdom' },
        { '@type': 'Country', name: 'Canada' },
        { '@type': 'Country', name: 'Australia' },
        { '@type': 'Place', name: 'Worldwide' },
      ],
      sameAs: [
        'https://www.facebook.com/quranacademee1/',
        'https://www.instagram.com/quranacademee1',
        'https://www.youtube.com/@quranacademee1/',
        'https://www.linkedin.com/company/quran-academee/',
        'https://vm.tiktok.com/ZS9aQUPXsJsD9-S4Mg9/',
      ],
      knowsAbout: [
        'Online Islamic Education',
        'Online Quran Reading',
        'Online Quran Teacher',
        'Tajweed Teacher',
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
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Online Quran & Islamic Education Courses',
        itemListElement: COURSES_DATA.map((course) => ({
          '@type': 'Offer',
          price: `${course.startingPrice}.00`,
          priceCurrency: course.currency,
          category: 'Paid',
          availability: 'https://schema.org/InStock',
          url: `${SITE_URL}/courses/${course.slug}`,
          offeredBy: { '@id': ORGANIZATION_ID },
          itemOffered: {
            '@type': 'Course',
            '@id': `${SITE_URL}/courses/${course.slug}#course`,
            name: course.title,
            description: course.answerFirstSummary,
            url: `${SITE_URL}/courses/${course.slug}`,
            provider: { '@id': ORGANIZATION_ID },
          },
        })),
      },
    },
    {
      '@type': 'WebSite',
      '@id': WEBSITE_ID,
      url: SITE_URL,
      name: SITE_NAME,
      alternateName: 'Quran Academee Online Quran Academy',
      description:
        'International online Quran academy providing live 1-on-1 online Islamic education, online Quran reading, certified Quran and Tajweed teachers, basics of Islam, and Islamic courses for teens, kids, and adults.',
      keywords: TARGET_KEYWORDS.join(', '),
      inLanguage: 'en-US',
      copyrightHolder: {
        '@id': ORGANIZATION_ID,
      },
      publisher: {
        '@id': ORGANIZATION_ID,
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
            __html: serializeJsonLd(organizationAndWebsiteSchema),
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
