import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

const CoursesSection = () => {
  // --- Color Palette from About Section ---
  const PRIMARY_BLUE = '#1447E6'; // Deep Electric Blue
  const ACCENT_BLUE = '#53A2FF'; // Clear Sky Blue
  const SECTION_BG = '#F7F9FF'; // Very light, cool blueish gray (consistent background)
  const TEXT_DARK = '#0F172A'; // Almost black
  const TEXT_MEDIUM = '#334155'; // Subtler text

  // Sample images (paths remain the same)
  const courseImages = {
    tech: '/images/courses/tech.jpg',
    management: '/images/courses/management.jpg',
    finance: '/images/courses/finance.jpg',
    law: '/images/courses/law.jpg',
    science: '/images/courses/science.jpg',
    vocational: '/images/courses/vocational.jpg',
  };

  const courseCategories = [
    {
      id: 1,
      title: 'Computer Science & AI',
      count: '40+ Programs',
      link: '/institutes/tech',
      image: courseImages.tech,
    },
    {
      id: 2,
      title: 'Business & Management (MBA)',
      count: '15+ Specializations',
      link: '/institutes/management',
      image: courseImages.management,
    },
    {
      id: 3,
      title: 'Finance & Accounting',
      count: '25+ Courses',
      link: '/institutes/finance',
      image: courseImages.finance,
    },
    {
      id: 4,
      title: 'Law & Legal Studies',
      count: '10+ Degrees',
      link: '/institutes/law',
      image: courseImages.law,
    },
    {
      id: 5,
      title: 'Pure & Applied Sciences',
      count: '30+ Courses',
      link: '/institutes/science',
      image: courseImages.science,
    },
    {
      id: 6,
      title: 'Vocational & Certification',
      count: '60+ Certificates',
      link: '/institutes/vocational',
      image: courseImages.vocational,
    },
  ];

  // --- Framer Motion Variants ---
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15, delayChildren: 0.2 },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 60, rotateX: 5 },
    visible: { 
      opacity: 1, 
      y: 0, 
      rotateX: 0,
      transition: { duration: 0.7, ease: 'easeOut' } 
    },
  };

  const headingVariants = {
    hidden: { opacity: 0, y: -20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: 'easeOut' } },
  };

  return (
    <section 
      className="py-18" 
      style={{ backgroundColor: SECTION_BG }} 
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16">
        
        {/* --- Heading --- */}
        <motion.div
          className="text-center mb-16"
          variants={headingVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          <p 
            className="text-lg font-semibold uppercase tracking-widest mb-2"
            style={{ color: ACCENT_BLUE }} // Using Accent Blue
          >
            Explore Opportunities
          </p>
          <h2 
            className="text-5xl font-black tracking-tight" 
            style={{ color: TEXT_DARK }}
          >
            Our Popular Course Categories
          </h2>
          {/* Stylized Separator */}
          <div className="mt-4 mx-auto h-1 w-28 rounded-full shadow-lg" style={{ backgroundColor: PRIMARY_BLUE }} />
        </motion.div>

        {/* --- Course Cards Grid --- */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
        >
          {courseCategories.map(({ id, title, count, link, image }) => (
            <motion.a
              key={id}
              href={link}
              className="relative group block rounded-2xl overflow-hidden bg-white shadow-2xl transition-all duration-500 ease-out border border-gray-100"
              variants={cardVariants}
              // Enhanced hover effect with shadow using PRIMARY_BLUE
              whileHover={{ 
                y: -10, 
                scale: 1.02, 
                boxShadow: `0 30px 60px #1447E633, 0 10px 15px #1447E61A` 
              }}
            >
              {/* Image Container */}
              <div className="aspect-[3/2] overflow-hidden">
                <img
                  src={image}
                  alt={title}
                  className="object-cover w-full h-full transition-transform duration-700 group-hover:scale-110"
                />
              </div>
              
              {/* Content Box at the Bottom */}
              <div className="p-6">
                <h3 className="text-2xl font-bold mb-1" style={{ color: TEXT_DARK }}>
                  {title}
                </h3>
                <p className="text-base font-medium mb-4" style={{ color: TEXT_MEDIUM }}>
                  {count}
                </p>

                {/* Styled Link with Icon */}
                <div 
                  className="inline-flex items-center gap-2 text-md font-semibold transition-colors duration-300 group-hover:text-opacity-80"
                  style={{ color: PRIMARY_BLUE }} // Using Primary Blue
                >
                  Explore Programs
                  <ArrowRight 
                    size={20} 
                    className="transition-transform duration-300 group-hover:translate-x-1"
                  />
                </div>
              </div>
              
              {/* Decorative Accent on Hover */}
              <div 
                className="absolute inset-x-0 bottom-0 h-1 transition-all duration-300 opacity-0 group-hover:opacity-100"
                style={{ background: PRIMARY_BLUE }} 
              />
            </motion.a>
          ))}
        </motion.div>

        {/* CTA Button */}
        <div className="text-center mt-20">
          <a
            href="/search-courses"
            className="inline-block px-12 py-4 text-lg font-bold rounded-full transition duration-300 transform shadow-xl border-2"
            style={{ 
                backgroundColor: PRIMARY_BLUE, // Using Primary Blue
                color: 'white',
                borderColor: PRIMARY_BLUE,
                boxShadow: `0 15px 30px -10px #1447E660` // Deep shadow for CTA
            }}
            onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.02)'}
            onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
          >
            Search All 150+ Courses
          </a>
        </div>
      </div>
    </section>
  );
};

export default CoursesSection;