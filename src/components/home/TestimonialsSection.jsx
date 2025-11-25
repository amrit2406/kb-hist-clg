import React from 'react';
import { motion } from 'framer-motion';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Autoplay } from 'swiper/modules';
import { Quote } from 'lucide-react';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';

const TestimonialsSection = () => {
  // --- Color Palette from previous sections ---
  const PRIMARY_BLUE = '#1447E6'; // Deep Electric Blue
  const ACCENT_BLUE = '#53A2FF'; // Clear Sky Blue
  const SECTION_BG = '#F7F9FF'; // Very light, cool blueish gray
  const TEXT_DARK = '#0F172A'; // Almost black
  const TEXT_MEDIUM = '#334155'; // Subtler text
  
  // Testimonial Data (retained)
  const testimonials = [
    {
      id: 1,
      quote: "The management program at KB HIST was truly transformational. The faculty's industry insights and the rigorous curriculum prepared me perfectly for my role at a top global consultancy.",
      name: "Anjali Sharma",
      title: "Alumna, College of Management",
      company: "Senior Consultant, Deloitte"
    },
    {
      id: 2,
      quote: "The state-of-the-art labs and research opportunities in the School of Technology are unmatched. I wouldn't have secured a position at Google without the specialized training I received here.",
      name: "Rohan Patel",
      title: "Alumnus, School of Technology",
      company: "Software Engineer, Google"
    },
    {
      id: 3,
      quote: "The focus on practical experience and ethical practice at the Law School gave me the confidence to start my own firm right after graduation. A truly empowering education.",
      name: "Priya Menon",
      title: "Alumna, Law & Judiciary School",
      company: "Founding Partner, Zenith Legal"
    },
    {
      id: 4,
      quote: "The research institute fostered my curiosity. I published two papers before graduation, which was instrumental in receiving a full scholarship for my Ph.D. abroad.",
      name: "David Lee",
      title: "Student, Research & Science Institute",
      company: "Ph.D. Candidate, MIT"
    },
    {
      id: 5,
      quote: "The hands-on vocational training was precise and highly effective, allowing me to secure a specialized technician role immediately upon course completion.",
      name: "Sara Khan",
      title: "Alumna, Vocational Studies",
      company: "Lead Technician, TechCorp"
    },
  ];

  // Framer Motion variants
  const headingVariants = {
    hidden: { opacity: 0, y: -20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.7 } },
  };

  return (
    <section className="py-24 sm:py-32" style={{ backgroundColor: SECTION_BG }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <motion.div 
          className="text-center mb-16"
          variants={headingVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          <p className="text-lg font-semibold uppercase tracking-widest mb-2" style={{ color: ACCENT_BLUE }}>
            SUCCESS STORIES
          </p>
          <h2 className="text-5xl font-black tracking-tight" style={{ color: TEXT_DARK }}>
            What Our <span style={{ color: PRIMARY_BLUE }}>Alumni Say</span>
          </h2>
          <div className="mt-4 mx-auto h-1 w-28 rounded-full shadow-lg" style={{ backgroundColor: PRIMARY_BLUE }} />
        </motion.div>

        {/* Testimonials Swiper Carousel */}
        <div className="relative">
          {/* Custom Swiper Pagination Styling (Injected to make dots blue) */}
          <style jsx global>
            {`
              .swiper-pagination-bullet {
                background: ${TEXT_MEDIUM} !important;
                opacity: 0.5 !important;
                transition: all 0.3s ease;
              }
              .swiper-pagination-bullet-active {
                background: ${PRIMARY_BLUE} !important;
                opacity: 1 !important;
                width: 20px !important;
                border-radius: 8px !important;
              }
            `}
          </style>

          <Swiper
            modules={[Pagination, Autoplay]}
            spaceBetween={30}
            // Configuration for 3 cards on desktop
            breakpoints={{
              640: {
                slidesPerView: 1,
              },
              1024: {
                slidesPerView: 3,
                spaceBetween: 30,
              },
            }}
            loop={true}
            autoplay={{
              delay: 6000,
              disableOnInteraction: false,
            }}
            pagination={{ clickable: true }}
            className="pb-16" // Add padding for the pagination dots
          >
            {testimonials.map((testimonial) => (
              <SwiperSlide key={testimonial.id}>
                <motion.div 
                  className="h-full flex flex-col p-6 md:p-8 bg-white rounded-xl shadow-2xl border border-blue-50 transition-all duration-300 transform hover:shadow-3xl"
                  style={{ 
                    // Custom shadow using the primary color
                    boxShadow: `0 15px 30px -10px ${PRIMARY_BLUE}1A` 
                  }}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5 }}
                >
                  
                  {/* Oversized Quote Icon */}
                  <Quote 
                    size={64} 
                    className="mb-4 self-start" 
                    style={{ color: ACCENT_BLUE, opacity: 0.7 }} 
                  />
                  
                  {/* Quote Text */}
                  <p className="text-md italic leading-relaxed flex-grow" style={{ color: TEXT_MEDIUM }}>
                    "{testimonial.quote}"
                  </p>

                  {/* Gradient Separator */}
                  <div 
                    className="w-12 h-1 mt-6 mb-4 rounded-full" 
                    style={{ background: `linear-gradient(90deg, ${PRIMARY_BLUE}, ${ACCENT_BLUE})` }} 
                  />

                  {/* Author Info */}
                  <div>
                    <p className="text-lg font-bold" style={{ color: TEXT_DARK }}>{testimonial.name}</p>
                    <p className="text-sm" style={{ color: PRIMARY_BLUE }}>{testimonial.company}</p>
                    <p className="text-xs font-medium mt-1" style={{ color: TEXT_MEDIUM }}>{testimonial.title}</p>
                  </div>
                </motion.div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;