import React from 'react';
import { motion } from 'framer-motion';

const HeroSection = () => {
  const PRIMARY_COLOR = '#05347A';
  const ACCENT_BLUE = '#1E40AF';

  const fadeUp = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.9, ease: 'easeOut' } },
  };

  const fadeIn = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { duration: 1.2 } },
  };

  return (
    <section className="relative flex items-center justify-center min-h-[95vh] overflow-hidden bg-gradient-to-b from-[#020b1c] to-[#031a4d]">
      
      {/* background gradient and decorative animated orbs */}
      <motion.div
        className="absolute top-0 left-0 w-full h-full"
        variants={fadeIn}
        initial="hidden"
        animate="visible"
      >
        <div className="absolute top-[-100px] left-[-100px] w-[500px] h-[500px] bg-blue-800/20 rounded-full blur-[180px]" />
        <div className="absolute bottom-[-120px] right-[-150px] w-[500px] h-[500px] bg-blue-500/20 rounded-full blur-[200px]" />
      </motion.div>

      {/* optional overlay pattern */}
      <div className="absolute inset-0 bg-[url('/images/noise-pattern.png')] opacity-5"></div>

      {/* text container */}
      <motion.div
        className="relative z-10 text-center max-w-4xl px-6 sm:px-10"
        initial="hidden"
        animate="visible"
        variants={{
          visible: { transition: { staggerChildren: 0.25 } },
        }}
      >
        <motion.p 
          className="text-blue-300 text-sm md:text-base uppercase tracking-widest mb-4 font-medium"
          variants={fadeUp}
        >
          Knowledge Beyond Boundaries
        </motion.p>

        <motion.h1
          className="text-white text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-extrabold mb-6 leading-tight tracking-tight"
          variants={fadeUp}
        >
          Transform Your
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-300">
            {' '}Education.
          </span>
        </motion.h1>

        <motion.p
          className="text-gray-300 text-lg sm:text-xl md:text-2xl max-w-2xl mx-auto mb-12 leading-relaxed"
          variants={fadeUp}
        >
          Discover a world of excellence, innovation, and opportunity with the KB HIST Group of Institutes.
        </motion.p>

        <motion.div className="flex flex-wrap justify-center gap-6" variants={fadeUp}>
          <a
            href="/explore-institutes"
            className="px-10 py-4 bg-blue-600 hover:bg-blue-700 rounded-full text-lg font-semibold text-white shadow-lg transition transform hover:-translate-y-1 hover:shadow-2xl"
            style={{ boxShadow: '0 0 25px rgba(37, 99, 235, 0.4)' }}
          >
            Explore Institutes
          </a>
          <a
            href="/admissions"
            className="px-10 py-4 border border-blue-400 text-blue-200 hover:bg-blue-600 hover:text-white rounded-full text-lg font-medium transition transform hover:-translate-y-1"
          >
            Start Admission
          </a>
        </motion.div>
      </motion.div>

      {/* subtle horizontal light streak animation */}
      <motion.div
        className="absolute bottom-36 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-blue-400/50 to-transparent"
        animate={{ opacity: [0.3, 0.8, 0.3] }}
        transition={{ duration: 5, repeat: Infinity }}
      />
    </section>
  );
};

export default HeroSection;
