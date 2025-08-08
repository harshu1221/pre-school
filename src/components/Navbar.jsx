import React, { useState, useEffect } from 'react';
import { Search, Moon, Menu, X, Heart } from 'lucide-react';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const navItems = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Programs', href: '#programs' },
    { name: 'Reviews', href: '#testimonials' },
    { name: 'Contact', href: '#contact' }
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${
      isScrolled 
        ? 'bg-orange-500/95 backdrop-blur-md shadow-xl' 
        : 'bg-orange-500'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
        
        {/* Logo */}
        <div className="max-w-200xl w-full">
          <div className="flex items-center justify-between h-16 sm:h-20">
            <img src="/assets/logo.jpeg" alt="logo" className="w-44 " />

            {/* Other navbar items */}
          </div>
        </div>


        {/* { <div className="flex items-center flex-shrink-0">
          <span className="text-lg sm:text-xl lg:text-2xl font-bold text-white transition-all duration-300">
            <span className="hidden sm:inline">Sunshine Preschool</span>
            <span className="sm:hidden">Sunshine</span>
          </span>
        </div> } */}


          {/* Desktop Navigation */}
          <div className="hidden lg:block flex-1 max-w-2xl mx-8">
            <ul className="flex items-center justify-center space-x-6">
              {navItems.map((item, index) => (
                <li key={index} className="flex-1">
                  <a
                    href={item.href}
                    className="block text-center px-4 xl:px-6 py-3 rounded-lg font-medium text-white hover:bg-blue-900 hover:scale-105 hover:shadow-lg transition-all duration-300"
                  >
                    {item.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Search and Actions - Desktop */}
          {/* <div className="hidden md:flex items-center space-x-3 lg:space-x-4">
            <div className="relative">
              <div className="flex items-center bg-white/20 hover:bg-white/30 rounded-full px-4 lg:px-5 py-2.5 transition-all duration-300">
                <input
                  type="text"
                  placeholder="Search..."
                  className="bg-transparent border-0 outline-none text-sm w-24 lg:w-32 focus:w-32 lg:focus:w-48 transition-all duration-300 text-white placeholder-white/80 font-medium"
                />
                <Search className="w-4 h-4 ml-2 text-white/80 hover:text-white transition-colors duration-300" />
              </div>
            </div>
            
          </div> */}

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="p-2 rounded-lg text-white hover:bg-blue-900 hover:scale-110 transition-all duration-300"
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        <div className={`md:hidden transition-all duration-500 ease-in-out ${
          isMenuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
        } overflow-hidden`}>
          <div className="py-4 space-y-2 border-t border-white/20">
            {navItems.map((item, index) => (
              <a
                key={index}
                href={item.href}
                className="block px-4 py-3 rounded-lg font-medium text-white hover:bg-blue-900 hover:translate-x-2 hover:shadow-lg transition-all duration-300"
                onClick={() => setIsMenuOpen(false)}
              >
                {item.name}
              </a>
            ))}
            
            {/* Mobile Search */}
            <div className="px-4 pt-4">
              <div className="flex items-center bg-white/20 hover:bg-white/30 rounded-full px-4 py-3 transition-all duration-300">
                <input
                  type="text"
                  placeholder="Search..."
                  className="bg-transparent border-0 outline-none flex-1 text-white placeholder-white/80 font-medium"
                />
                <Search className="w-4 h-4 ml-2 text-white/80" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;