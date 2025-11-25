import React from 'react';
import { motion } from 'framer-motion';
import { Lightbulb, Trophy, Users, History, ArrowRight } from 'lucide-react';

// --- Color Palette Enhancement (UPDATED) ---
const PRIMARY_BLUE = '#1447E6'; // Deep Electric Blue (Main action color)
const ACCENT_BLUE = '#53A2FF'; // Clear Sky Blue (Highlight color)
const LIGHT_BG = '#F7F9FF'; // Very light, cool blueish gray for background
const CONTENT_BG = '#FFFFFF'; // Pure white for the main content card
const TEXT_DARK = '#0F172A'; // Darkest text for premium contrast
const TEXT_MEDIUM = '#334155'; // Subtler text

// Framer Motion variants (retained for animation quality)
const fadeInUp = {
  hidden: { opacity: 0, y: 50 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.9, ease: 'easeOut' } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15, delayChildren: 0.3 }
  }
};

const itemVariant = {
  hidden: { opacity: 0, x: -30 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.7, ease: 'easeOut' } }
};

export const App = () => {
  return (
    <AboutSection />
  );
};

const AboutSection = () => {
  return (
    <section
      // Section Padding set to py-18 as requested
      className="py-18 sm:py-28 overflow-hidden" 
      style={{ backgroundColor: LIGHT_BG }}
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16">

        {/* --- Heading Area --- */}
        <motion.div
          className="text-center mb-20"
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          <p
            className="text-lg font-semibold tracking-wider uppercase mb-4"
            style={{ color: ACCENT_BLUE }}
          >
            OUR LEGACY
          </p>
          <h2
            // Heading size set to text-5xl as requested
            className="text-5xl font-black leading-tight tracking-tight" 
            style={{ color: TEXT_DARK }}
          >
            The <span style={{ color: PRIMARY_BLUE }}>KB HIST</span> Difference
          </h2>
          {/* Stylized separator using gradient */}
          <div className="flex justify-center mt-6">
            <div 
              className="h-1 w-16 rounded-full shadow-lg" 
              style={{ background: `linear-gradient(90deg, ${ACCENT_BLUE}, ${PRIMARY_BLUE})` }}
            />
          </div>
        </motion.div>

        {/* --- Content Grid --- */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-16 items-start">
          
          {/* Left Column - Main Narrative */}
          <motion.div
            className="lg:col-span-7"
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
          >
            <h3
              className="text-4xl md:text-5xl font-bold mb-8 leading-snug"
              style={{ color: TEXT_DARK }}
            >
              A Commitment to <span style={{ color: PRIMARY_BLUE }}>Holistic Growth</span>
            </h3>
            
            <p
              className="text-xl leading-relaxed mb-8 border-l-4 pl-6"
              style={{ color: TEXT_MEDIUM, borderColor: PRIMARY_BLUE }}
            >
              Founded on the principle of transforming potential into reality, the **KB HIST Group of Institutes** has been a cornerstone of academic excellence for decades. We believe in nurturing not just scholars, but ethical leaders equipped to navigate the complexities of the modern global landscape.
            </p>
            
            <p
              className="text-lg leading-relaxed mb-12"
              style={{ color: TEXT_MEDIUM }}
            >
              Our diverse colleges, spanning technology, management, and arts, operate under a unified vision: to provide **state-of-the-art infrastructure** and a world-class faculty that inspire curiosity and foster groundbreaking research, ensuring every student reaches their peak potential.
            </p>
            
            {/* Stylish Link Button */}
            <a
              href="/full-history"
              className="inline-flex items-center gap-2 px-8 py-3 rounded-xl font-bold shadow-lg transition-all duration-300 ease-in-out transform"
              style={{ 
                backgroundColor: PRIMARY_BLUE, // Use the stronger blue for the button
                color: CONTENT_BG,
                boxShadow: `0 10px 25px -5px ${PRIMARY_BLUE}50` // Custom shadow using the main blue
              }}
              onMouseEnter={(e) => { 
                e.currentTarget.style.transform = 'translateY(-2px) scale(1.02)';
                e.currentTarget.style.boxShadow = `0 15px 35px -8px ${PRIMARY_BLUE}70`;
              }}
              onMouseLeave={(e) => { 
                e.currentTarget.style.transform = 'translateY(0) scale(1)';
                e.currentTarget.style.boxShadow = `0 10px 25px -5px ${PRIMARY_BLUE}50`;
              }}
            >
              Read Our Full Story
              <ArrowRight size={20} />
            </a>
          </motion.div>

          {/* Right Column - Core Pillars Card */}
          <motion.div
            className="lg:col-span-5 p-8 md:p-12 rounded-3xl border border-blue-100"
            style={{ 
              backgroundColor: CONTENT_BG,
              // Multi-layer shadow for a floating, premium look
              boxShadow: '0 25px 50px -12px rgba(20, 71, 230, 0.25), 0 10px 15px -3px rgba(20, 71, 230, 0.1)'
            }}
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
          >
            <h4
              className="text-3xl font-extrabold mb-10 pb-4 border-b border-blue-100"
              style={{ color: PRIMARY_BLUE }}
            >
              Our Core Pillars
            </h4>

            <motion.div
              className="space-y-10"
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
            >
              {[
                {
                  icon: Lightbulb,
                  title: "Innovation Focused",
                  desc: "Driving future industries through cutting-edge research and adaptive curricula."
                },
                {
                  icon: Trophy,
                  title: "Accredited Excellence",
                  desc: "Globally recognized standards in teaching and pedagogy, verified by top bodies."
                },
                {
                  icon: Users,
                  title: "Industry Partnerships",
                  desc: "Ensuring 100% relevance and robust employment opportunities for graduates."
                },
                {
                  icon: History,
                  title: "Decades of Legacy",
                  desc: "A rich history of academic tradition and success, building trust since establishment."
                }
              ].map((item, index) => (
                <motion.div
                  key={index}
                  className="flex items-start gap-6 group cursor-pointer transition-all duration-300 p-3 -m-3 rounded-xl hover:bg-blue-50"
                  variants={itemVariant}
                >
                  {/* Icon Container with Gradient (using new colors) */}
                  <div
                    className="flex items-center justify-center w-14 h-14 rounded-full flex-shrink-0 transition-all duration-500 transform group-hover:scale-105"
                    style={{ 
                      background: `linear-gradient(135deg, ${ACCENT_BLUE} 0%, ${PRIMARY_BLUE} 100%)`, 
                      boxShadow: `0 4px 10px ${PRIMARY_BLUE}40`
                    }}
                  >
                    <item.icon size={28} color={CONTENT_BG} />
                  </div>
                  
                  {/* Text Content */}
                  <div>
                    <p 
                      className="text-xl font-bold mb-1 transition-colors duration-300 group-hover:text-blue-700" 
                      style={{ color: TEXT_DARK }}
                    >
                      {item.title}
                    </p>
                    <p 
                      className="text-base leading-relaxed" 
                      style={{ color: TEXT_MEDIUM }}
                    >
                      {item.desc}
                    </p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;