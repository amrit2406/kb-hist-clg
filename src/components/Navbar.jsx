import React, { useState } from 'react';
import { Menu, X, ChevronDown, BookOpen } from 'lucide-react'; // Using Lucide Icons for premium feel

// Define Institute data for the Mega-Menu
const institutes = [
  { name: 'School of Technology', link: '/tech', description: 'Cutting-edge engineering and computer science programs.' },
  { name: 'College of Management', link: '/mgmt', description: 'MBA and business programs focused on leadership.' },
  { name: 'School of Arts & Science', link: '/arts', description: 'Diverse courses in humanities and pure sciences.' },
  { name: 'KB Vocational Training', link: '/voc', description: 'Skill-based and industry-ready certification courses.' },
];

const Header = () => {
  const [isMegaMenuOpen, setIsMegaMenuOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Deep Navy Color: #05347A
  const PRIMARY_COLOR = '#05347A'; 

  return (
    <header className="sticky top-0 z-50 bg-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          
          {/* Logo/Brand */}
          <a href="/" className="text-2xl font-extrabold tracking-tight" style={{ color: PRIMARY_COLOR }}>
            KB HIST <span className="text-black font-light">Group</span>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex space-x-8 items-center">
            <a href="/" className="text-black hover:text-gray-600 transition duration-300 py-2 font-medium">
              Home
            </a>
            
            {/* Mega-Menu Trigger */}
            <div 
              className="relative" 
              onMouseEnter={() => setIsMegaMenuOpen(true)}
              onMouseLeave={() => setIsMegaMenuOpen(false)}
            >
              <button className="flex items-center text-black hover:text-gray-600 transition duration-300 py-2 font-medium">
                Institutes <ChevronDown size={16} className={`ml-1 transition-transform ${isMegaMenuOpen ? 'rotate-180' : 'rotate-0'}`} />
              </button>

              {/* Mega-Menu Content */}
              {isMegaMenuOpen && (
                <div 
                  className="absolute left-1/2 transform -translate-x-1/2 mt-0 w-max bg-white shadow-2xl rounded-lg overflow-hidden border border-gray-100 p-6 z-50"
                  style={{ minWidth: '600px' }} 
                >
                  <div className="grid grid-cols-2 gap-6">
                    {institutes.map((inst) => (
                      <a 
                        key={inst.name} 
                        href={inst.link} 
                        className="p-4 rounded-lg hover:bg-gray-50 transition duration-200 flex items-start group"
                      >
                        <BookOpen size={24} className="mr-3 mt-1" style={{ color: PRIMARY_COLOR }} />
                        <div>
                          <p className="font-semibold text-black group-hover:text-[#05347A]">{inst.name}</p>
                          <p className="text-sm text-gray-500 mt-0.5">{inst.description}</p>
                        </div>
                      </a>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <a href="/courses" className="text-black hover:text-gray-600 transition duration-300 py-2 font-medium">
              Courses
            </a>
            <a href="/contact" className="text-white px-5 py-2 rounded-lg font-semibold transition duration-300 shadow-md hover:opacity-90" style={{ backgroundColor: PRIMARY_COLOR }}>
              Apply Now
            </a>
          </nav>

          {/* Mobile Menu Button */}
          <button 
            className="lg:hidden p-2 rounded-md text-black hover:text-gray-600 focus:outline-none"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay (Simplified) */}
      {isMobileMenuOpen && (
        <div className="lg:hidden absolute top-20 left-0 w-full bg-white shadow-xl p-4 z-40">
          <a href="/" className="block py-3 text-black hover:bg-gray-50 px-3 rounded-md">Home</a>
          <div className="py-3 text-black px-3 font-medium">Institutes</div>
          {institutes.map((inst) => (
            <a key={inst.name} href={inst.link} className="block py-2 pl-6 text-gray-700 hover:bg-gray-50 text-sm rounded-md border-l border-gray-200">
              {inst.name}
            </a>
          ))}
          <a href="/courses" className="block py-3 text-black hover:bg-gray-50 px-3 rounded-md">Courses</a>
          <a href="/contact" className="block mt-2 text-center text-white px-5 py-2 rounded-lg font-semibold" style={{ backgroundColor: PRIMARY_COLOR }}>
            Apply Now
          </a>
        </div>
      )}
    </header>
  );
};

export default Header;