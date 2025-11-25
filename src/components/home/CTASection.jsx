import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

const CTASection = () => {
  // Define colors
  const PRIMARY_COLOR = '#05347A'; // Deep Navy
  const ACCENT_COLOR_LIGHT = '#1A4D9F'; // Slightly lighter shade for visual interest

  // Framer Motion variants
  const ctaVariants = {
    hidden: { opacity: 0, scale: 0.9 },
    visible: { 
      opacity: 1, 
      scale: 1, 
      transition: { duration: 0.7, ease: 'easeOut' } 
    }
  };

  const textVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0, 
      transition: { duration: 0.6, staggerChildren: 0.1 } 
    }
  };
  
  return (
    // Section uses the primary color as the background for maximum impact
    <section className="py-20 sm:py-28" style={{ backgroundColor: PRIMARY_COLOR }}>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        
        <motion.div
          variants={textVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          {/* Main Headline */}
          <motion.h2 
            className="text-4xl sm:text-5xl font-extrabold tracking-tight text-white mb-4"
            variants={textVariants}
          >
            Ready to Shape Your Future?
          </motion.h2>

          {/* Subtext */}
          <motion.p 
            className="text-xl text-gray-200 mb-10 max-w-2xl mx-auto"
            variants={textVariants}
          >
            Explore our admissions process and take the first step toward a world-class education at the KB HIST Group of Institutes.
          </motion.p>

          {/* Primary CTA Button */}
          <motion.a
            href="/admissions"
            className="inline-flex items-center justify-center px-10 py-4 text-lg font-bold text-[#05347A] bg-white rounded-lg shadow-2xl transition duration-300 transform hover:scale-[1.03] hover:shadow-3xl"
            variants={ctaVariants}
          >
            Start Your Application Today
            <ArrowRight size={20} className="ml-3" />
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
};

export default CTASection;