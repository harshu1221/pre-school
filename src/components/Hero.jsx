import React from 'react';
import { Star, Users, Award, Phone } from 'lucide-react';

const Hero = () => {
  return (
    <section id="home" className="relative bg-gradient-to-br from-orange-50 to-white pt-16 sm:pt-20 lg:pt-24 pb-12 sm:pb-16 overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute top-0 right-0 w-64 h-64 sm:w-96 sm:h-96 bg-orange-100 rounded-full -translate-y-32 sm:-translate-y-48 translate-x-32 sm:translate-x-48 opacity-50"></div>
      <div className="absolute bottom-0 left-0 w-48 h-48 sm:w-64 sm:h-64 bg-blue-100 rounded-full translate-y-24 sm:translate-y-32 -translate-x-24 sm:-translate-x-32 opacity-50"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center min-h-[500px] sm:min-h-[600px]">
          {/* Left Content */}
          <div className="space-y-6 sm:space-y-8 text-center lg:text-left">
            <div className="space-y-4">
              <div className="inline-flex items-center px-3 sm:px-4 py-2 bg-orange-100 text-orange-800 rounded-full text-xs sm:text-sm font-medium">
                <Star className="w-3 h-3 sm:w-4 sm:h-4 mr-2 fill-current" />
                Award-Winning Preschool
              </div>
              
              <h1 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold text-gray-900 leading-tight">
                Where Little
                <span className="text-orange-500 block">Minds Grow</span>
                <span className="text-blue-900">Big Dreams</span>
              </h1>
              
              <p className="text-base sm:text-lg lg:text-xl text-gray-600 leading-relaxed max-w-lg mx-auto lg:mx-0">
                Nurturing creativity, building confidence, and fostering a love for learning 
                in a safe, engaging environment designed for your child's development.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              
              <button className="bg-orange-500 hover:bg-orange-600 text-white px-6 sm:px-8 py-3 sm:py-4 rounded-xl font-semibold text-base sm:text-lg transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl">
                Schedule a Tour
              </button>
              
              <a 
                href="tel:+917065122306"
                className="flex items-center justify-center bg-white border-2 border-blue-900 text-blue-900 hover:bg-blue-900 hover:text-white px-6 sm:px-8 py-3 sm:py-4 rounded-xl font-semibold text-base sm:text-lg transition-all duration-300 group"
              >
                <Phone className="w-4 h-4 sm:w-5 sm:h-5 mr-2 group-hover:scale-110 transition-transform" />
                Contact Us
              </a>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 sm:gap-8 pt-6 sm:pt-8 border-t border-gray-200">
              <div className="text-center">
                <div className="text-2xl sm:text-3xl font-bold text-blue-900">23+</div>
                <div className="text-gray-600 text-xs sm:text-sm">Years Experience</div>
              </div>
              <div className="text-center">
                <div className="text-2xl sm:text-3xl font-bold text-orange-500">200+</div>
                <div className="text-gray-600 text-xs sm:text-sm">Happy Families</div>
              </div>
              <div className="text-center">
                <div className="text-2xl sm:text-3xl font-bold text-blue-900">98%</div>
                <div className="text-gray-600 text-xs sm:text-sm">Satisfaction Rate</div>
              </div>
            </div>
          </div>

          {/* Right Content - Image */}
          <div className="relative order-first lg:order-last">
            <div className="relative z-10">
              <img 
                src="/assets/play room.jpg" 
                alt="Happy children learning and playing"
                className="w-full h-64 sm:h-80 lg:h-[500px] xl:h-[600px] object-cover rounded-2xl shadow-2xl"
              />
              
              {/* Floating cards */}
              <div className="absolute -top-3 sm:-top-6 -left-3 sm:-left-6 bg-white p-3 sm:p-4 rounded-xl shadow-lg">
                <div className="flex items-center space-x-2 sm:space-x-3">
                  <div className="w-8 h-8 sm:w-12 sm:h-12 bg-orange-100 rounded-full flex items-center justify-center">
                    <Users className="w-4 h-4 sm:w-6 sm:h-6 text-orange-500" />
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900 text-sm sm:text-base">Small Classes</div>
                    <div className="text-xs sm:text-sm text-gray-600">8:1 Ratio</div>
                  </div>
                </div>
              </div>
              
              <div className="absolute -bottom-3 sm:-bottom-6 -right-3 sm:-right-6 bg-white p-3 sm:p-4 rounded-xl shadow-lg">
                <div className="flex items-center space-x-2 sm:space-x-3">
                  <div className="w-8 h-8 sm:w-12 sm:h-12 bg-blue-100 rounded-full flex items-center justify-center">
                    <Award className="w-4 h-4 sm:w-6 sm:h-6 text-blue-900" />
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900 text-sm sm:text-base">Certified</div>
                    <div className="text-xs sm:text-sm text-gray-600">Teachers</div>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Background decoration */}
            <div className="absolute inset-0 bg-gradient-to-tr from-orange-200 to-blue-200 rounded-2xl transform rotate-3 scale-105 opacity-20"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;