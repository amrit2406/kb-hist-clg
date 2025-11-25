import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Plus, Minus, HelpCircle, Phone, Mail, MessageSquare } from 'lucide-react';

const FAQSection = () => {
  // --- Color Palette from previous sections ---
  const PRIMARY_BLUE = '#1447E6'; // Deep Electric Blue
  const ACCENT_BLUE = '#53A2FF'; // Clear Sky Blue
  const SECTION_BG = '#F7F9FF'; // Very light, cool blueish gray
  const TEXT_DARK = '#0F172A'; // Almost black
  const TEXT_MEDIUM = '#334155'; // Subtler text

  // State to manage which FAQ item is open
  const [openIndex, setOpenIndex] = useState(null);

  // Data for Frequently Asked Questions (retained)
  const faqData = [
    {
      id: 1,
      question: "How do I apply to one of the KB HIST Institutes?",
      answer: "Applications are processed centrally through the KB HIST admissions portal. You can find the 'Apply Now' button on the header and the Hero section. Select your desired institute and program during the initial registration process. Deadlines are typically announced in March."
    },
    {
      id: 2,
      question: "Are the degrees from all institutes accredited?",
      answer: "Yes, all our constituent colleges and schools hold the highest level of national accreditation and many programs are internationally recognized, ensuring global transferability and career acceptance."
    },
    {
      id: 3,
      question: "What is the placement record of the group?",
      answer: "The KB HIST Group maintains an excellent placement record, consistently achieving over 90% placement across all major streams. We have dedicated placement cells and strong ties with over 300+ industry partners."
    },
    {
      id: 4,
      question: "Can I switch between institutes or courses after admission?",
      answer: "Course changes are subject to availability, eligibility criteria, and administrative approval, typically within the first semester. Switching institutes is less common but may be considered on a case-by-case basis."
    },
    {
      id: 5,
      question: "Is financial aid or scholarship available?",
      answer: "Yes, we offer various merit-based scholarships and need-based financial aid options. Details on eligibility and application procedures can be found on our dedicated 'Scholarships' page."
    },
  ];

  // Function to toggle the open state of an item
  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  // Framer Motion variants
  const sectionVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { 
      opacity: 1, 
      y: 0, 
      transition: { duration: 0.8, ease: 'easeOut' } 
    }
  };
  
  const contactVariants = {
    hidden: { opacity: 0, scale: 0.9 },
    visible: { opacity: 1, scale: 1, transition: { duration: 0.7, delay: 0.4 } }
  };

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
            QUICK ANSWERS
          </p>
          <h2 className="text-5xl font-black tracking-tight" style={{ color: TEXT_DARK }}>
            Frequently Asked <span style={{ color: PRIMARY_BLUE }}>Questions</span>
          </h2>
          <div className="mt-4 mx-auto h-1 w-28 rounded-full shadow-lg" style={{ backgroundColor: PRIMARY_BLUE }} />
        </motion.div>

        {/* --- Grid Layout: FAQ (Left) and Contact Card (Right) --- */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-start">
            
            {/* Left Column: FAQ Accordion List (2/3 width) */}
            <motion.div 
                className="lg:col-span-2 space-y-5"
                variants={sectionVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.1 }}
            >
                {faqData.map((item, index) => (
                    <div 
                        key={item.id} 
                        className={`bg-white rounded-xl shadow-lg transition-all duration-500 overflow-hidden ${openIndex === index ? 'ring-2 ring-offset-2 ring-blue-300' : 'hover:shadow-xl'}`}
                    >
                        {/* Question Button (Accordion Header) */}
                        <button
                            className={`w-full flex justify-between items-center p-6 text-left transition-all duration-300 ${openIndex === index ? 'bg-blue-50' : 'hover:bg-gray-50'}`}
                            onClick={() => toggleFAQ(index)}
                            aria-expanded={openIndex === index}
                            aria-controls={`faq-answer-${item.id}`}
                        >
                            <div className="flex items-center">
                                <HelpCircle size={24} className="mr-4 flex-shrink-0" style={{ color: PRIMARY_BLUE }} />
                                <span className={`text-xl font-bold transition-colors duration-300 ${openIndex === index ? 'text-blue-900' : 'text-gray-800'}`}>
                                    {item.question}
                                </span>
                            </div>
                            {openIndex === index ? (
                                <Minus size={28} className="flex-shrink-0" style={{ color: ACCENT_BLUE }} />
                            ) : (
                                <Plus size={28} className="flex-shrink-0" style={{ color: PRIMARY_BLUE }} />
                            )}
                        </button>

                        {/* Answer Content (Accordion Body) */}
                        <motion.div
                            id={`faq-answer-${item.id}`}
                            initial={false}
                            animate={{ height: openIndex === index ? 'auto' : 0 }}
                            transition={{ duration: 0.4, ease: 'easeInOut' }}
                            className="overflow-hidden"
                        >
                            <div className="pt-0 pb-6 px-14">
                                <p className="text-gray-600 leading-relaxed text-base" style={{ color: TEXT_MEDIUM }}>
                                    {item.answer}
                                </p>
                            </div>
                        </motion.div>
                    </div>
                ))}
            </motion.div>

            {/* Right Column: Contact CTA Card (1/3 width) */}
            <motion.div 
                className="lg:col-span-1 p-8 rounded-2xl sticky top-20"
                style={{ 
                    backgroundColor: PRIMARY_BLUE, 
                    color: 'white',
                    boxShadow: `0 25px 50px -12px ${PRIMARY_BLUE}60`
                }}
                variants={contactVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.1 }}
            >
                <MessageSquare size={40} className="mb-4" style={{ color: ACCENT_BLUE }}/>
                <h3 className="text-3xl font-extrabold mb-4">
                    Can't Find Your Answer?
                </h3>
                <p className="text-lg opacity-90 mb-8">
                    Our dedicated admissions team is here to assist you with any specific queries you may have about our programs or campuses.
                </p>

                <div className="space-y-4">
                    <a href="tel:+1-555-123-4567" className="flex items-center gap-3 text-lg font-semibold hover:underline">
                        <Phone size={20} style={{ color: ACCENT_BLUE }}/>
                        Call Us: +1 (555) 123-4567
                    </a>
                    <a href="mailto:admissions@kbhist.edu" className="flex items-center gap-3 text-lg font-semibold hover:underline">
                        <Mail size={20} style={{ color: ACCENT_BLUE }}/>
                        Email: admissions@kbhist.edu
                    </a>
                </div>
                
            </motion.div>
        </div>
      </div>
    </section>
  );
};

export default FAQSection;