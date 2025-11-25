import React from 'react';
import { motion } from 'framer-motion';
import { Award, Globe, UserCheck, ShieldCheck, TrendingUp, Zap, ArrowRight } from 'lucide-react';

const WhyChooseUsSection = () => {
  // --- Color Palette from previous sections ---
  const PRIMARY_BLUE = '#1447E6'; // Deep Electric Blue
  const ACCENT_BLUE = '#53A2FF'; // Clear Sky Blue
  const SECTION_BG = '#F7F9FF'; // Very light, cool blueish gray
  const TEXT_DARK = '#0F172A'; // Almost black
  const TEXT_MEDIUM = '#334155'; // Subtler text
  
  // Data for key features/reasons (retained)
  const features = [
    { 
      id: 1, 
      title: 'Global Accreditation', 
      description: 'Degrees recognized internationally, opening doors to global careers.', 
      icon: Globe 
    },
    { 
      id: 2, 
      title: '100% Placement Support', 
      description: 'Dedicated cell ensuring every graduate has professional opportunities.', 
      icon: UserCheck 
    },
    { 
      id: 3, 
      title: 'Industry-Ready Curriculum', 
      description: 'Courses designed with direct input from industry leaders and experts.', 
      icon: ShieldCheck 
    },
    { 
      id: 4, 
      title: 'State-of-the-Art Labs', 
      description: 'Modern infrastructure and cutting-edge technology for research.', 
      icon: Zap 
    },
    { 
      id: 5, 
      title: 'Ranked Faculty', 
      description: 'Learn from professors with extensive research and industry experience.', 
      icon: Award 
    },
    { 
      id: 6, 
      title: 'High ROI on Education', 
      description: 'Proven track record of success and rapid career progression.', 
      icon: TrendingUp 
    },
  ];

  // Framer Motion variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 40, scale: 0.95 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { duration: 0.7, ease: 'easeOut' },
    },
  };
  
  const headingVariants = {
    hidden: { opacity: 0, x: -50 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.8, ease: 'easeOut' } },
  };


  return (
    <section className="py-24 sm:py-32" style={{ backgroundColor: SECTION_BG }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          
          {/* Left Column: Headline and Summary (Col span 5) */}
          <motion.div 
            className="lg:col-span-5 lg:sticky top-20" // Made sticky for better scroll interaction
            variants={headingVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
          >
            <p className="text-lg font-semibold uppercase tracking-widest mb-3" style={{ color: ACCENT_BLUE }}>
              YOUR FUTURE STARTS HERE
            </p>
            <h2 className="text-5xl font-black tracking-tight mb-6" style={{ color: TEXT_DARK }}>
              Why KB HIST Group <span style={{ color: PRIMARY_BLUE }}>Stands Apart.</span>
            </h2>
            <div className="mt-4 h-1 w-24 rounded-full mb-8" style={{ backgroundColor: PRIMARY_BLUE }} />

            <p className="text-xl leading-relaxed mb-10" style={{ color: TEXT_MEDIUM }}>
              Choosing your college is choosing your career trajectory. The KB HIST Group offers a distinct advantage—a fusion of **academic rigor, global connectivity, and real-world applicability**—ensuring our graduates are leaders from day one.
            </p>
            
            <a
              href="/admissions"
              className="inline-flex items-center gap-2 px-10 py-4 text-lg font-bold text-white rounded-full shadow-2xl transition duration-300 transform"
              style={{ 
                backgroundColor: PRIMARY_BLUE,
                boxShadow: `0 15px 30px -10px ${PRIMARY_BLUE}60`
              }}
              onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.03)'}
              onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
            >
              Start Your Application
              <ArrowRight size={20} />
            </a>
          </motion.div>

          {/* Right Column: Features Grid (Col span 7) */}
          <motion.div 
            className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-8"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
          >
            {features.map((feature) => (
              <motion.div 
                key={feature.id} 
                className="p-8 bg-white rounded-xl shadow-xl border border-blue-50 transition-all duration-500 transform group cursor-pointer" // Elevated card design
                variants={itemVariants}
                whileHover={{ 
                    y: -8, 
                    boxShadow: `0 20px 40px ${PRIMARY_BLUE}33` // Deeper shadow on hover
                }}
              >
                {/* Icon Container with Gradient */}
                <div
                  className="flex items-center justify-center w-14 h-14 rounded-full mb-5 transition-all duration-500 transform group-hover:scale-110"
                  style={{ 
                    background: `linear-gradient(135deg, ${ACCENT_BLUE} 0%, ${PRIMARY_BLUE} 100%)`, 
                    boxShadow: `0 4px 10px ${PRIMARY_BLUE}40`
                  }}
                >
                  <feature.icon size={28} color="white" />
                </div>

                <h3 className="text-xl font-bold mb-2" style={{ color: TEXT_DARK }}>
                  {feature.title}
                </h3>
                <p className="text-base leading-relaxed" style={{ color: TEXT_MEDIUM }}>
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default WhyChooseUsSection;