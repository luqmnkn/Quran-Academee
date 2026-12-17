'use client';

import React, { useState } from 'react';
import Hero from './Hero';
import Services from './Services';
import About from './About';
import WhyChooseUs from './WhyChooseUs';
import TrustCredibility from './TrustCredibility';
import Testimonials from './Testimonials';
import InquiryForm from './InquiryForm';
import FAQSection from './FAQSection';

export default function HomeClient() {
  const [selectedCourseSelection, setSelectedCourseSelection] = useState('');

  // Handle Course Selection by opening the Free Trial Modal
  const handleOpenTrialModal = (planOrCourseName?: string) => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      params.set('trial', 'true');
      if (planOrCourseName) {
        params.set('plan', planOrCourseName);
      } else {
        params.delete('plan');
      }
      const newUrl = `${window.location.pathname}?${params.toString()}`;
      window.history.replaceState(null, '', newUrl);
      window.dispatchEvent(new Event('open-trial-modal'));
    }
  };

  const handleCourseSelection = (courseName: string) => {
    handleOpenTrialModal(courseName);
  };

  const handleLeadSubmitInHero = (data: unknown) => {
    console.log('Lead sync from hero:', data);
  };

  return (
    <>
      <Hero
        onOpenTrialModal={() => handleOpenTrialModal()}
        onSubmitInquiry={handleLeadSubmitInHero}
      />

      <Services
        onSelectCourse={handleCourseSelection}
        onOpenTrialModal={() => handleOpenTrialModal()}
      />

      <About onOpenTrialModal={() => handleOpenTrialModal()} />

      <WhyChooseUs />

      <TrustCredibility />

      <Testimonials />

      <InquiryForm
        sectionId="booktrialclass"
        prefilledCourse={
          selectedCourseSelection && selectedCourseSelection.toLowerCase().includes('plan')
            ? ''
            : selectedCourseSelection
        }
        onClearPrefill={() => setSelectedCourseSelection('')}
      />

      <FAQSection />
    </>
  );
}
