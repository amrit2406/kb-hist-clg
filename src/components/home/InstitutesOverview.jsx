import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

const InstitutesOverview = () => {
  // --- Color Palette from previous sections ---
  const PRIMARY_BLUE = '#1447E6'; // Deep Electric Blue
  const ACCENT_BLUE = '#53A2FF'; // Clear Sky Blue
  const SECTION_BG = '#F7F9FF'; // Very light, cool blueish gray
  const TEXT_DARK = '#0F172A'; // Almost black
  const TEXT_MEDIUM = '#334155'; // Subtler text
  const TEXT_LIGHT = '#6B7280'; // Even lighter gray for subtext

  // Example image URLs (replace with real ones)
  const instituteImages = {
    tech: 'https://images.unsplash.com/photo-1518770660439-46f49f40e014?q=80&w=2940&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', // Example image
    management: 'https://images.unsplash.com/photo-1552588478-f7b534d7f8d9?q=80&w=2940&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', // Example image
    research: 'https://images.unsplash.com/photo-1507413245164-6160d8298b31?q=80&w=2940&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', // Example image
    law: 'https://images.unsplash.com/photo-1590283603417-6b4532e3a681?q=80&w=2940&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', // Example image
    arts: 'https://images.unsplash.com/photo-1549725227-84a1a681d6d8?q=80&w=2940&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', // Example image
    vocational: 'https://images.unsplash.com/photo-1510531704581-5b2870972060?q=80&w=2940&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', // Example image
  };

  const institutes = [
    { 
      id: 1, 
      name: 'KB School of Technology', 
      tagline: 'Innovating the Future of Engineering.', 
      link: '/institutes/tech',
      image: instituteImages.tech,
    },
    { 
      id: 2, 
      name: 'KB College of Management', 
      tagline: 'Developing global business leaders.', 
      link: '/institutes/management',
      image: instituteImages.management,
    },
    { 
      id: 3, 
      name: 'KB Research & Science Institute', 
      tagline: 'Pioneering breakthroughs in core sciences.', 
      link: '/institutes/research',
      image: instituteImages.research,
    },
    { 
      id: 4, 
      name: 'KB Law & Judiciary School', 
      tagline: 'Upholding justice with ethical practice.', 
      link: '/institutes/law',
      image: instituteImages.law,
    },
    { 
      id: 5, 
      name: 'KB School of Arts & Humanities', 
      tagline: 'Fostering creative and critical thinking.', 
      link: '/institutes/arts',
      image: instituteImages.arts,
    },
    { 
      id: 6, 
      name: 'KB Centre for Vocational Studies', 
      tagline: 'Skills for immediate professional impact.', 
      link: '/institutes/vocational',
      image: instituteImages.vocational,
    },
  ];

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.12, delayChildren: 0.2 }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 60, rotateX: -5 },
    visible: { opacity: 1, y: 0, rotateX: 0, transition: { duration: 0.7, ease: 'easeOut' } },
  };

  const headingVariants = {
    hidden: { opacity: 0, y: -20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: 'easeOut' } },
  };

  return (
    <section className="py-24 sm:py-32" style={{ backgroundColor: SECTION_BG }}>
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16">
        {/* Section Heading */}
        <motion.div 
          className="text-center mb-16"
          variants={headingVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          <p className="text-lg font-semibold uppercase tracking-widest mb-2" style={{ color: ACCENT_BLUE }}>
            Choose Your Path
          </p>
          <h2 className="text-5xl font-black tracking-tight" style={{ color: TEXT_DARK }}>
            Our <span style={{ color: PRIMARY_BLUE }}>Colleges & Schools</span>
          </h2>
          <div className="mt-4 mx-auto h-1 w-28 rounded-full shadow-lg" style={{ backgroundColor: PRIMARY_BLUE }} />
        </motion.div>

        {/* Institutes Grid - Enhanced Design */}
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10" // Grid spacing
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
        >
          {institutes.map(({id, name, tagline, link, image}) => (
            <motion.a
              key={id}
              href={link}
              className="group relative block rounded-2xl overflow-hidden bg-white shadow-2xl transition-all duration-500 ease-out border border-blue-100" // Deeper shadow, rounded-2xl
              variants={cardVariants}
              // Enhanced hover effects for premium feel
              whileHover={{ 
                y: -10, 
                scale: 1.01, 
                boxShadow: `0 30px 60px ${PRIMARY_BLUE}33, 0 10px 15px ${PRIMARY_BLUE}1A` // Custom shadow
              }}
            >
              {/* Image with dynamic overlay */}
              <div className="aspect-[3/2] overflow-hidden relative"> {/* Fixed aspect ratio */}
                <img 
                  src={image} 
                  alt={name} 
                  className="object-cover w-full h-full transform group-hover:scale-110 transition-transform duration-700" // Slower, smoother zoom
                  loading="lazy"
                />
                {/* Dynamic gradient overlay that brightens on hover */}
                <div 
                  className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent 
                             transition-all duration-500 group-hover:from-transparent group-hover:to-transparent" 
                />
                <div 
                  className="absolute inset-0 bg-gradient-to-b from-blue-500/10 to-transparent opacity-0 
                             transition-opacity duration-500 group-hover:opacity-100" // Light blue highlight on hover
                />
              </div>

              {/* Content Area */}
              <div className="p-6 md:p-8 relative">
                <h3 className="text-2xl font-bold mb-2" style={{ color: TEXT_DARK }}>
                  {name}
                </h3>
                <p className="text-base" style={{ color: TEXT_MEDIUM }}>
                  {tagline}
                </p>
                <div 
                  className="mt-5 inline-flex items-center gap-2 text-md font-semibold transition-colors duration-300 group-hover:text-opacity-90"
                  style={{ color: PRIMARY_BLUE }}
                >
                  Explore Programs <ArrowRight size={20} className="transition-transform duration-300 group-hover:translate-x-1" />
                </div>
              </div>

              {/* Decorative bottom border on hover */}
              <div 
                className="absolute inset-x-0 bottom-0 h-1 bg-gradient-to-r from-blue-400 to-blue-700 opacity-0 
                           transition-all duration-500 transform group-hover:opacity-100 group-hover:translate-y-0"
                style={{ background: `linear-gradient(90deg, ${ACCENT_BLUE}, ${PRIMARY_BLUE})` }}
              />
            </motion.a>
          ))}
        </motion.div>

        {/* CTA below the grid */}
        <div className="text-center mt-20">
          <a
            href="/all-institutes"
            className="inline-flex items-center gap-3 px-12 py-4 text-lg font-bold rounded-full transition duration-300 transform shadow-xl border-2"
            style={{ 
                backgroundColor: PRIMARY_BLUE, 
                color: 'white',
                borderColor: PRIMARY_BLUE,
                boxShadow: `0 15px 30px -10px ${PRIMARY_BLUE}60` 
            }}
            onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.02)'}
            onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
          >
            View All Institutes & Departments
            <ArrowRight size={20} />
          </a>
        </div>
      </div>
    </section>
  );
};

export default InstitutesOverview;
