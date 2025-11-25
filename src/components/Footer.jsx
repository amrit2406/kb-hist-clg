import React from 'react';
import { Mail, MapPin, Phone, Facebook, Twitter, Linkedin, Instagram } from 'lucide-react';

const Footer = () => {
  // Define colors
  const PRIMARY_COLOR = '#05347A'; // Deep Navy
  const TEXT_COLOR = '#B0C4DE'; // Light gray/blue text for high contrast on navy background
  
  // Data for links
  const quickLinks = [
    { name: 'Admissions', href: '/admissions' },
    { name: 'Courses Search', href: '/search-courses' },
    { name: 'Alumni Network', href: '/alumni' },
    { name: 'Research & Faculty', href: '/research' },
    { name: 'Contact Us', href: '/contact' },
  ];

  const institutes = [
    { name: 'School of Technology', href: '/institutes/tech' },
    { name: 'College of Management', href: '/institutes/management' },
    { name: 'R&D Institute', href: '/institutes/research' },
    { name: 'Law & Judiciary School', href: '/institutes/law' },
    { name: 'Vocational Studies', href: '/institutes/vocational' },
  ];

  const socialLinks = [
    { icon: Facebook, href: '#', label: 'Facebook' },
    { icon: Twitter, href: '#', label: 'Twitter' },
    { icon: Linkedin, href: '#', label: 'LinkedIn' },
    { icon: Instagram, href: '#', label: 'Instagram' },
  ];

  return (
    <footer className="pt-20 pb-8" style={{ backgroundColor: PRIMARY_COLOR }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Footer Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-4 gap-12 border-b border-gray-700 pb-12">
          
          {/* Column 1: Logo and Motto */}
          <div className="col-span-2 md:col-span-1">
            <h3 className="text-3xl font-extrabold tracking-tight text-white mb-3">
              KB HIST
            </h3>
            <p className="text-sm leading-relaxed" style={{ color: TEXT_COLOR }}>
              Shaping Leaders, Inspiring Futures. A unified vision for academic excellence and innovation across all our constituent institutes.
            </p>
            <div className="flex space-x-4 mt-6">
              {socialLinks.map((link) => (
                <a 
                  key={link.label} 
                  href={link.href} 
                  aria-label={link.label} 
                  className="text-white hover:text-gray-300 transition duration-300"
                >
                  <link.icon size={24} />
                </a>
              ))}
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h4 className="text-lg font-bold text-white mb-4">Quick Links</h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a href={link.href} className="text-sm hover:text-white transition duration-300" style={{ color: TEXT_COLOR }}>
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Our Institutes */}
          <div>
            <h4 className="text-lg font-bold text-white mb-4">Our Institutes</h4>
            <ul className="space-y-3">
              {institutes.map((inst) => (
                <li key={inst.name}>
                  <a href={inst.href} className="text-sm hover:text-white transition duration-300" style={{ color: TEXT_COLOR }}>
                    {inst.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact Information */}
          <div>
            <h4 className="text-lg font-bold text-white mb-4">Contact</h4>
            <div className="space-y-3">
                <div className="flex items-start">
                    <MapPin size={20} className="mr-3 mt-1 flex-shrink-0" style={{ color: TEXT_COLOR }} />
                    <p className="text-sm" style={{ color: TEXT_COLOR }}>KB HIST Group HQ, Knowledge City, Area 101</p>
                </div>
                <div className="flex items-center">
                    <Phone size={20} className="mr-3 flex-shrink-0" style={{ color: TEXT_COLOR }} />
                    <a href="tel:+911234567890" className="text-sm hover:text-white transition" style={{ color: TEXT_COLOR }}>+91 1234 567 890</a>
                </div>
                <div className="flex items-center">
                    <Mail size={20} className="mr-3 flex-shrink-0" style={{ color: TEXT_COLOR }} />
                    <a href="mailto:info@kbhisteducation.com" className="text-sm hover:text-white transition" style={{ color: TEXT_COLOR }}>info@kbhisteducation.com</a>
                </div>
            </div>
          </div>
        </div>

        {/* Copyright and Legal Section */}
        <div className="mt-8 pt-4 flex flex-col md:flex-row justify-between items-center text-center md:text-left">
          <p className="text-sm" style={{ color: TEXT_COLOR }}>
            &copy; {new Date().getFullYear()} KB HIST Group of Institutes. All Rights Reserved.
          </p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="/privacy" className="text-sm hover:text-white transition" style={{ color: TEXT_COLOR }}>Privacy Policy</a>
            <a href="/terms" className="text-sm hover:text-white transition" style={{ color: TEXT_COLOR }}>Terms of Use</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;