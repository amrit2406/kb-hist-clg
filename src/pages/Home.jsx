import React from 'react';
import { motion } from 'framer-motion';
import HeroSection from '../components/home/Hero';
import AboutUsSection from '../components/home/About';
import InstitutesOverview from '../components/home/InstitutesOverview';
import CoursesSection from '../components/home/CoursesSection';
import WhyChooseUsSection from '../components/home/WhyChooseUsSection';
import TestimonialsSection from '../components/home/TestimonialsSection';
import FAQSection from '../components/home/FAQSection';
import ContactUsSection from '../components/home/ContactUsSection';
import CTASection from '../components/home/CTASection';


export default function Home() {
  return (
    <div className="flex flex-col">
      <HeroSection />
      <AboutUsSection />
      <InstitutesOverview />
      <CoursesSection />
      <WhyChooseUsSection />
      <TestimonialsSection />
      <FAQSection />
      <ContactUsSection />
      <CTASection />
    </div>
  );
}
