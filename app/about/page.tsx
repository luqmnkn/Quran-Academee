import React from 'react';
import type { Metadata } from 'next';
import Image from 'next/image';
import { CheckCircle } from 'lucide-react';
import TeamMarquee from '@/components/TeamMarquee';
import CourseCtaCard from '@/components/CourseCtaCard';

export const metadata: Metadata = {
  title: {
    absolute: 'About Quran Academee | Faculty & Scholarly Supervision',
  },
  description:
    'Learn about our online Quran academy under Sheikh Jawwad Musa (Madinah University), our 1-on-1 methodology, and certified teachers worldwide.',
  keywords: [
    'quran academy',
    'online Islamic education',
    'Sheikh Jawwad Musa',
    'online quran teacher',
    'Quran Academee faculty',
  ],
  alternates: {
    canonical: 'https://www.quranacademee.com/about',
  },
  openGraph: {
    title: 'About Quran Academee | Faculty & Scholarly Supervision',
    description:
      'Learn about our online Quran academy under Sheikh Jawwad Musa (Madinah University), our 1-on-1 methodology, and certified teachers worldwide.',
    url: 'https://www.quranacademee.com/about',
    siteName: 'Quran Academee',
    images: [
      {
        url: '/images/link.png',
        width: 1200,
        height: 630,
        alt: 'About Quran Academee — Online Quran Academy',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'About Quran Academee | Faculty & Scholarly Supervision',
    description:
      'Learn about our online Quran academy under Sheikh Jawwad Musa (Madinah University), our 1-on-1 methodology, and certified teachers worldwide.',
    images: [
      {
        url: '/images/link.png',
        alt: 'About Quran Academee — Online Quran Academy',
      },
    ],
  },
};

export default function AboutPage() {
  const aboutSchema = {
    '@context': 'https://schema.org',
    '@type': 'AboutPage',
    '@id': 'https://www.quranacademee.com/about#webpage',
    url: 'https://www.quranacademee.com/about',
    name: 'About Quran Academee',
    description:
      'The story, scholarly leadership, and pedagogical methodology of Quran Academee, under the academic supervision of Sheikh Jawwad Musa.',
    mainEntity: {
      '@id': 'https://www.quranacademee.com/#organization',
      '@type': 'EducationalOrganization',
      name: 'Quran Academee',
      url: 'https://www.quranacademee.com',
      logo: 'https://www.quranacademee.com/images/favicon.png',
      description:
        'An international online Quran academy guiding students from foundational reading and Hifz to deep translation and practical daily Islamic life under scholarly supervision.',
      founder: {
        '@type': 'Person',
        name: 'Sheikh Jawwad Musa',
        jobTitle: 'Head of Academic & Scholarly Supervision',
        alumniOf: {
          '@type': 'CollegeOrUniversity',
          name: 'Islamic University of Madinah',
        },
        description:
          'Graduate of the prestigious Islamic University of Madinah, overseeing Quran Academee’s course design, teacher accreditation, and pedagogical integrity.',
      },
      numberOfEmployees: {
        '@type': 'QuantitativeValue',
        value: 50,
      },
    },
  };

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: 'https://www.quranacademee.com',
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'About',
        item: 'https://www.quranacademee.com/about',
      },
    ],
  };

  return (
    <div className="min-h-screen bg-slate-50/50 text-[#0B3951] pt-24 sm:pt-28 pb-20 relative overflow-hidden">
      {/* Schema.org JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutSchema).replace(/</g, '\\u003c') }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema).replace(/</g, '\\u003c') }}
      />

      {/* Background Glow Accents */}
      <div className="absolute top-0 right-1/4 w-[650px] h-[650px] bg-[#1C8DC8]/5 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute top-1/2 left-0 w-[550px] h-[550px] bg-[#116c9c]/5 rounded-full blur-[140px] pointer-events-none" />

      {/* HERO SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center mb-16 sm:mb-20">
        <h1 className="font-display font-[900] text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-[#0B3951] tracking-tight leading-[1.1] mb-6 max-w-4xl mx-auto">
          Recite with{' '}
          <span className="font-allura inline-block py-1 text-transparent bg-clip-text bg-gradient-to-r from-[#1C8DC8] via-[#146299] to-[#0B3951]">
            Beauty
          </span>
          , Understand with{' '}
          <span className="font-allura inline-block py-1 text-transparent bg-clip-text bg-gradient-to-r from-[#1C8DC8] via-[#146299] to-[#0B3951]">
            Depth
          </span>
          , Live with{' '}
          <span className="font-allura inline-block py-1 text-transparent bg-clip-text bg-gradient-to-r from-[#1C8DC8] via-[#146299] to-[#0B3951]">
            Purpose
          </span>
        </h1>

        <p className="font-sans text-base sm:text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">
          Quran Academee was founded to bridge the gap between mechanical recitation and living Islamic character. Guided by authentic scholars, we provide personalized 1-on-1 Quran education to Muslim families worldwide.
        </p>
      </section>

      {/* SECTION 1: WHY WE BUILT QURAN ACADEMEE */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-20 sm:mb-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
          {/* Left Column: 3 Problems + Solution (Pure white background, no cards) */}
          <div className="lg:col-span-7 order-2 lg:order-1 bg-white rounded-2xl sm:rounded-3xl border border-sky-100/90 p-6 sm:p-8 lg:p-10 shadow-sm flex flex-col justify-center">
            <div className="space-y-6">
              <div>
                <span className="text-lg font-bold uppercase tracking-wider text-[#0284C7] px-3 py-1  inline-block mb-4">
                  The Core Challenges in Islamic Education
                </span>

                <div className="space-y-4">
                  {/* Problem 1 */}
                  <div>
                    <h3 className="font-display font-bold text-base sm:text-lg text-[#0B3951] mb-1">
                      1. Inauthentic Teaching &amp; Lack of Scholarly Supervision
                    </h3>
                  </div>

                  {/* Problem 2 */}
                  <div>
                    <h3 className="font-display font-bold text-base sm:text-lg text-[#0B3951] mb-1">
                      2. Mechanical Recitation Without Understanding or Connection
                    </h3>
                  </div>

                  {/* Problem 3 */}
                  <div>
                    <h3 className="font-display font-bold text-base sm:text-lg text-[#0B3951] mb-1">
                      3. Fragmented Learning Missing Duas, Namaz, and Living Ethics
                    </h3>
                  </div>
                </div>
              </div>

              {/* Solution Paragraph */}
              <div className="pt-5 border-t border-slate-100">
                <h4 className="font-display font-bold text-sm uppercase tracking-wider text-[#1C8DC8] mb-2">
                  How Quran Academee Solves This
                </h4>
                <p className="text-sm sm:text-base text-slate-700 leading-relaxed font-medium">
                  Under the direct supervision of graduates from the Islamic University of Madinah, Quran Academee provides a complete, structured developmental lifecycle for every student. From a child&apos;s very first Arabic letter in Qaida to our comprehensive Islamic Essentials program, we guide students through accurate recitation with Tajweed, daily prayers (Salah/Namaz), authentic Duas, and Quranic translation—transforming recitation into a living bond with Allah and building strong Islamic character.
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Blue Background Card matching form section */}
          <div className="lg:col-span-5 order-1 lg:order-2 flex flex-col justify-center bg-[#0B3951] text-white rounded-2xl sm:rounded-3xl p-6 sm:p-8 lg:p-12 shadow-xl relative overflow-hidden min-h-[15x0px] lg:min-h-[420px]">
            {/* Background Decorative Lines & Pattern */}
            <div className="absolute inset-0 pointer-events-none opacity-20 overflow-hidden">
              <svg className="w-full h-full" viewBox="0 0 400 400" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M-50 80 C120 20, 220 180, 450 60" stroke="#1C8DC8" strokeWidth="2.5" strokeDasharray="6 6" strokeLinecap="round" />
                <path d="M-50 180 C100 120, 260 260, 450 140" stroke="white" strokeWidth="2" strokeLinecap="round" />
                <path d="M-50 280 C140 200, 210 340, 450 240" stroke="#1C8DC8" strokeWidth="2.5" strokeDasharray="4 4" strokeLinecap="round" />
                <circle cx="340" cy="70" r="110" stroke="white" strokeWidth="2" />
                <circle cx="60" cy="330" r="85" stroke="#1C8DC8" strokeWidth="2" />
              </svg>
            </div>

            <div className="relative z-10 my-auto">
              <div className="relative inline-block">
                <h2 className="relative z-10 text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-display font-extrabold text-white leading-tight tracking-tight">
                  Why We Built Quran Academee<span className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl text-[#1C8DC8] font-black inline-block ml-0.5 leading-none">.</span>
                </h2>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: LEARN TO RECITE, UNDERSTAND, AND LIVE BY THE QURAN */}
      <section className="py-12 sm:py-16 md:py-20 bg-white relative overflow-hidden mb-20 sm:mb-28">
        <div className="absolute top-1/2 left-0 w-[500px] h-[500px] bg-[#1C8DC8]/3 rounded-full blur-[130px] -translate-y-1/2 pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 lg:gap-12 items-center text-left">
            {/* Left Column: Learning visual display */}
            <div className="lg:col-span-5 relative">
              <div className="absolute -top-6 -left-6 w-80 h-80 bg-[#1C8DC8]/5 blur-3xl pointer-events-none" />
              <div className="w-full h-full flex flex-col items-center justify-center">
                <Image
                  src="/images/footerLogo.png"
                  alt="Quran Academee online Islamic education and Quran academy emblem"
                  width={500}
                  height={400}
                  priority
                  className="w-[200px] h-[200px] md:w-full md:h-auto object-cover md:object-contain mx-auto"
                />
              </div>
            </div>

            {/* Right Column: Mission */}
            <div className="lg:col-span-7 space-y-6 sm:space-y-8 text-center lg:text-left mt-8 lg:mt-0">
              <h2 className="font-display font-[900] text-2xl sm:text-3xl lg:text-[38px] xl:text-[42px] text-[#0B3951] tracking-[-0.040em] leading-[1.15]">
                Learn to Recite, Understand, and{' '}
                <span className="font-allura text-transparent bg-clip-text bg-gradient-to-r from-[#1C8DC8] via-[#146299] to-[#0B3951]">
                  Live by the Quran
                </span>
              </h2>

              <p className="font-sans font-medium text-[17px] sm:text-[18px] text-slate-700 leading-relaxed max-w-2xl mx-auto lg:mx-0">
                At <strong>Quran Academee</strong>, our main purpose is helping students learn how to live according to the Quran in their daily choices, character, and family life.
              </p>

              <p className="font-sans font-medium text-[15px] sm:text-[16px] text-slate-600 leading-relaxed max-w-2xl mx-auto lg:mx-0">
                While we offer essential courses in reading, Tajweed, and memorization as foundational starting steps, our focus goes further—guiding learners to understand divine translation and apply Quranic values every day.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: SCHOLARLY SUPERVISION BANNER (MATCHES BLUE CARD MOCKUP) */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-6 mb-20 sm:mb-28">
        <div className="relative bg-gradient-to-r from-[#2092EC] via-[#2D73DB] to-[#3F4EB5] rounded-[28px] sm:rounded-[36px] shadow-2xl p-6 sm:p-8 md:p-0 text-white flex flex-col md:flex-row items-center md:items-end justify-between overflow-visible">
          
          {/* Sheikh Jawwad Cutout Photo (Desktop: Left with head overlapping above. Mobile: Top) */}
          <div className="relative w-64 sm:w-72 md:w-80 lg:w-[360px] shrink-0 -mt-20 sm:-mt-24 md:-mt-16 md:self-end flex justify-center z-10">
            <Image
              src="/images/shiekhJawwad.png"
              alt="Sheikh Jawwad Moosa, Madinah University graduate and Quran Academee academic supervisor"
              width={380}
              height={440}
              priority
              className="w-full h-auto object-contain drop-shadow-2xl select-none pointer-events-none"
            />
          </div>

          {/* Supervised Information (Desktop: Right centered text. Mobile: Below photo) */}
          <div className="flex-1 text-center py-6 sm:py-8 md:py-12 md:pr-10 lg:pr-14 md:pl-4 space-y-3 z-10">
            <h2 className="font-display font-[900] text-2xl sm:text-3xl lg:text-[34px] xl:text-[38px] text-white tracking-tight leading-tight">
              Supervised by Sheikh Jawwad<br className="hidden sm:inline" /> Moosa
            </h2>
            <p className="text-sm sm:text-base text-white/95 font-bold tracking-wide">
              Graduate, Islamic University of Madinah
            </p>
            <p className="text-xs sm:text-[13px] lg:text-sm text-white/90 leading-relaxed font-sans max-w-xl mx-auto font-normal pt-1">
              All curriculum standards, pedagogical methodology, and faculty accreditations at Quran Academee are supervised under the direct guidance of Sheikh Jawwad Musa, ensuring authentic classical tradition is faithfully preserved in every 1-on-1 virtual classroom.
            </p>
          </div>

        </div>
      </section>

      {/* SECTION 4: OUR TEAM (7 CARDS MOVING LEFT) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-20 sm:mb-28">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <h2 className="font-display font-[800] text-2xl sm:text-3xl text-[#0B3951] tracking-tight mt-2">
            Meet Our Dedicated Teaching Team
          </h2>
        </div>

        <TeamMarquee />
      </section>

      {/* SECTION 5: UNIFIED CTA CARD */}
      <CourseCtaCard className="mb-8" />
    </div>
  );
}
