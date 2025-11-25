import React from 'react';
import { motion } from 'framer-motion';
import { Mail, MapPin, Phone, Send } from 'lucide-react';

const ContactUsSection = () => {
  // --- Color Palette from previous sections ---
  const PRIMARY_BLUE = '#1447E6'; // Deep Electric Blue
  const ACCENT_BLUE = '#53A2FF'; // Clear Sky Blue
  const SECTION_BG = '#F7F9FF'; // Very light, cool blueish gray
  const TEXT_DARK = '#0F172A'; // Almost black
  const TEXT_MEDIUM = '#334155'; // Subtler text

  // Framer Motion variants
  const sectionVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { 
      opacity: 1, 
      y: 0, 
      transition: { duration: 0.8, ease: 'easeOut' } 
    }
  };

  const formVariants = {
    hidden: { opacity: 0, scale: 0.95 },
    visible: { 
      opacity: 1, 
      scale: 1, 
      transition: { duration: 0.8, delay: 0.2, ease: 'easeOut' } 
    }
  };

  const infoVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { 
      opacity: 1, 
      y: 0, 
      transition: { duration: 0.8, delay: 0.4, ease: 'easeOut' } 
    }
  };
  
  // Custom Input Component to apply brand styling
  const FormInput = ({ type = 'text', placeholder, rows = 1 }) => (
    <input 
      type={type} 
      placeholder={placeholder} 
      className={`w-full p-4 border border-gray-300 rounded-lg bg-gray-50 text-base transition duration-300 
                  focus:ring-2 focus:ring-[${PRIMARY_BLUE}] focus:border-[${PRIMARY_BLUE}] focus:bg-white`}
      rows={rows}
      // Note: Tailwind doesn't compile bracket colors dynamically, but this is the correct concept. 
      // The styles will be applied via the dynamic color vars if using a post-processor like PostCSS.
      style={{
        '--tw-ring-color': PRIMARY_BLUE,
        '--tw-focus-ring-color': PRIMARY_BLUE,
        resize: rows > 1 ? 'vertical' : 'none'
      }}
    />
  );
  
  // Custom Textarea Component
  const FormTextarea = ({ placeholder, rows = 5 }) => (
    <textarea 
      placeholder={placeholder} 
      rows={rows} 
      className={`w-full p-4 border border-gray-300 rounded-lg bg-gray-50 text-base transition duration-300 
                  focus:ring-2 focus:ring-[${PRIMARY_BLUE}] focus:border-[${PRIMARY_BLUE}] focus:bg-white resize-y`}
      style={{
        '--tw-ring-color': PRIMARY_BLUE,
        '--tw-focus-ring-color': PRIMARY_BLUE,
      }}
    ></textarea>
  );

  return (
    <section className="py-24 sm:py-32" style={{ backgroundColor: SECTION_BG }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <motion.div 
          className="text-center mb-16"
          variants={sectionVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          <p className="text-lg font-semibold uppercase tracking-widest mb-2" style={{ color: ACCENT_BLUE }}>
            GET IN TOUCH
          </p>
          <h2 className="text-5xl font-black tracking-tight" style={{ color: TEXT_DARK }}>
            We're Here to <span style={{ color: PRIMARY_BLUE }}>Answer Your Questions</span>
          </h2>
          <div className="mt-4 mx-auto h-1 w-28 rounded-full shadow-lg" style={{ backgroundColor: PRIMARY_BLUE }} />
        </motion.div>

        {/* Two-Column Contact Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Left Column: Contact Form (7/12 width) */}
          <motion.div 
            className="lg:col-span-7 bg-white p-8 md:p-12 rounded-2xl border border-blue-100"
            style={{ boxShadow: `0 25px 50px -12px ${PRIMARY_BLUE}33` }} // Deep shadow
            variants={formVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
          >
            <h3 className="text-3xl font-bold mb-8" style={{ color: TEXT_DARK }}>
              Send Us a Message
            </h3>
            
            <form className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <FormInput type="text" placeholder="Your Full Name" />
                <FormInput type="email" placeholder="Your Email Address" />
              </div>
              <FormInput type="text" placeholder="Subject (e.g., Admissions Inquiry)" />
              <FormTextarea placeholder="Your Message" rows="5" />
              
              <button 
                type="submit" 
                className="w-full flex justify-center items-center px-6 py-4 text-lg font-bold text-white rounded-lg shadow-xl transition duration-300 transform"
                style={{ 
                    backgroundColor: PRIMARY_BLUE,
                    boxShadow: `0 10px 20px -5px ${PRIMARY_BLUE}60`
                }}
                onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-2px)'}
                onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}
              >
                <Send size={20} className="mr-3" />
                Submit Inquiry
              </button>
            </form>
          </motion.div>

          {/* Right Column: Contact Info and Map (5/12 width) */}
          <motion.div 
            className="lg:col-span-5 space-y-8"
            variants={infoVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
          >
            {/* Contact Details Card */}
            <div 
                className="p-8 rounded-2xl" 
                style={{ 
                    background: `linear-gradient(135deg, ${PRIMARY_BLUE}, ${ACCENT_BLUE})`,
                    color: 'white',
                    boxShadow: `0 20px 40px -10px ${PRIMARY_BLUE}70`
                }}
            >
              <h4 className="text-2xl font-bold mb-5">Central Admissions Office</h4>
              <div className="space-y-5">
                <div className="flex items-start">
                  <MapPin size={24} className="mr-4 flex-shrink-0 mt-1" style={{ color: 'white' }} />
                  <p className="opacity-95 text-lg">KB HIST Group HQ, Knowledge City, Area 101, State, PIN 560001</p>
                </div>
                <div className="flex items-center">
                  <Phone size={24} className="mr-4 flex-shrink-0" style={{ color: 'white' }} />
                  <a href="tel:+911234567890" className="opacity-95 text-lg hover:underline transition">+91 1234 567 890 (Admissions)</a>
                </div>
                <div className="flex items-center">
                  <Mail size={24} className="mr-4 flex-shrink-0" style={{ color: 'white' }} />
                  <a href="mailto:admissions@kbhisteducation.com" className="opacity-95 text-lg hover:underline transition">admissions@kbhisteducation.com</a>
                </div>
              </div>
            </div>

            {/* Map Placeholder - Kept the border/shadow styling */}
            <div className="h-64 rounded-2xl overflow-hidden shadow-xl border border-gray-300">
                <div className="w-full h-full bg-gray-200 flex items-center justify-center">
                    <p className="font-bold text-xl" style={{ color: TEXT_MEDIUM }}>📍 Interactive Map Area</p>
                </div>
            </div>

          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ContactUsSection;