import React from 'react';
import { Heart, Facebook, Instagram, Twitter, Mail, Phone, MapPin, Youtube } from 'lucide-react';

const Footer = () => {
  const quickLinks = [
    { name: 'About Us', href: '#about' },
    { name: 'Programs', href: '#programs' },
    { name: 'Admissions', href: '#contact' },
    { name: 'Calendar', href: '#' },
    { name: 'Parent Portal', href: '#' }
  ];

  const programs = [
    { name: 'Toddler Program', href: '#programs' },
    { name: 'Preschool Program', href: '#programs' },
    { name: 'Pre-K Program', href: '#programs' },
    { name: 'Summer Camp', href: '#' },
    { name: 'After School Care', href: '#' }
  ];

  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer Content */}
        <div className="py-12 sm:py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Company Info */}
            <div className="lg:col-span-1">
              <div className="flex items-center mb-4 sm:mb-6">
                  <img src="/assets/logo-1.png" alt="logo" className="w-52 h-30"/>
              </div>
              <p className="text-gray-400 mb-4 sm:mb-6 leading-relaxed text-sm sm:text-base">
                Nurturing kids minds and building bright futures through quality early childhood education 
                in a safe, loving environment.
              </p>
              <div className="flex space-x-3 sm:space-x-4">
                <a href="#" className="w-8 h-8 sm:w-10 sm:h-10 bg-gray-800 hover:bg-orange-500 rounded-lg flex items-center justify-center transition-colors duration-300">
                  <Facebook className="w-4 h-4 sm:w-5 sm:h-5" />
                </a>
                <a href="#" className="w-8 h-8 sm:w-10 sm:h-10 bg-gray-800 hover:bg-orange-500 rounded-lg flex items-center justify-center transition-colors duration-300">
                  <Instagram className="w-4 h-4 sm:w-5 sm:h-5" />
                </a>
                <a href="#" className="w-8 h-8 sm:w-10 sm:h-10 bg-gray-800 hover:bg-orange-500 rounded-lg flex items-center justify-center transition-colors duration-300">
                  <Twitter className="w-4 h-4 sm:w-5 sm:h-5" />
                </a>
                <a href="#" className="w-8 h-8 sm:w-10 sm:h-10 bg-gray-800 hover:bg-orange-500 rounded-lg flex items-center justify-center transition-colors duration-300">
                  <Youtube className="w-4 h-4 sm:w-5 sm:h-5" />
                </a>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="text-base sm:text-lg font-semibold mb-4 sm:mb-6">Quick Links</h3>
              <ul className="space-y-2 sm:space-y-3">
                {quickLinks.map((link, index) => (
                  <li key={index}>
                    <a 
                      href={link.href} 
                      className="text-gray-400 hover:text-orange-500 transition-colors duration-300 text-sm sm:text-base"
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Programs */}
            <div>
              <h3 className="text-base sm:text-lg font-semibold mb-4 sm:mb-6">Our Programs</h3>
              <ul className="space-y-2 sm:space-y-3">
                {programs.map((program, index) => (
                  <li key={index}>
                    <a 
                      href={program.href} 
                      className="text-gray-400 hover:text-orange-500 transition-colors duration-300 text-sm sm:text-base"
                    >
                      {program.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact Info */}
            <div>
              <h3 className="text-base sm:text-lg font-semibold mb-4 sm:mb-6">Contact Info</h3>
              <div className="space-y-3 sm:space-y-4">
                <div className="flex items-start">
                  <MapPin className="w-4 h-4 sm:w-5 sm:h-5 text-orange-500 mr-2 sm:mr-3 mt-1 flex-shrink-0" />
                  <div className="text-gray-400 text-sm sm:text-base">
                    <p>T-229 NR. PARAM PURI, UTTAM NAGAR</p>
                    <p>New Delhi, 110059</p>
                  </div>
                </div>
                <div className="flex items-center">
                  <Phone className="w-4 h-4 sm:w-5 sm:h-5 text-orange-500 mr-2 sm:mr-3 flex-shrink-0" />
                  <a href="tel:+917065122306" className="text-gray-400 hover:text-orange-500 transition-colors duration-300 text-sm sm:text-base">
                    (+91) 7065122306, 7217680457
                  </a>
                </div>
                <div className="flex items-center">
                  <Mail className="w-4 h-4 sm:w-5 sm:h-5 text-orange-500 mr-2 sm:mr-3 flex-shrink-0" />
                  <a href="mailto:sarvprathamofficial@gmail.com" className="text-gray-400 hover:text-orange-500 transition-colors duration-300 text-sm sm:text-base">
                    sarvprathamofficial@gmail.com
                  </a>
                </div>
              </div>

              {/* Hours */}
              <div className="mt-4 sm:mt-6 p-3 sm:p-4 bg-gray-800 rounded-lg">
                <h4 className="font-semibold mb-2 text-sm sm:text-base">School Hours</h4>
                <p className="text-gray-400 text-xs sm:text-sm">Monday - Friday</p>
                <p className="text-orange-500 font-medium text-sm sm:text-base">7:00 AM - 6:00 PM</p>
              </div>
            </div>
          </div>
        </div>

        {/* Newsletter Signup */}
        <div className="border-t border-gray-800 py-6 sm:py-8">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-4">
            <div className="text-center lg:text-left">
              <h3 className="text-base sm:text-lg font-semibold mb-2">Stay Connected</h3>
              <p className="text-gray-400 text-sm sm:text-base">Get updates on Admissions, Events and Activites.</p>
            </div>
            <div className="flex w-full lg:w-auto max-w-md">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 lg:w-64 px-3 sm:px-4 py-2 sm:py-3 bg-gray-800 border border-gray-700 rounded-l-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent text-sm sm:text-base"
              />
              <button className="bg-orange-500 hover:bg-orange-600 px-4 sm:px-6 py-2 sm:py-3 rounded-r-lg font-semibold transition-colors duration-300 text-sm sm:text-base">
                Subscribe
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="border-t border-gray-800 py-4 sm:py-6">
          <div className="flex flex-col sm:flex-row items-center justify-between text-xs sm:text-sm text-gray-400 gap-4">
            <div className="text-center sm:text-left">
              <p>&copy; 2025 Sarvpratham Pathshala. All rights reserved.</p>
            </div>
            <div className="flex flex-wrap justify-center gap-4 sm:gap-6">
              <a href="#" className="hover:text-orange-500 transition-colors duration-300">Privacy Policy</a>
              <a href="#" className="hover:text-orange-500 transition-colors duration-300">Terms of Service</a>
              <a href="#" className="hover:text-orange-500 transition-colors duration-300">Accessibility</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;