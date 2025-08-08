import React from 'react';
import { Heart, Shield, BookOpen, Smile } from 'lucide-react';

const About = () => {
  const features = [
    {
      icon: Heart,
      title: "Nurturing Environment",
      description: "We create a warm, loving atmosphere where every child feels valued and supported in their unique journey."
    },
    {
      icon: Shield,
      title: "Safe & Secure",
      description: "Your child's safety is our top priority with secure facilities, trained staff, and comprehensive safety protocols."
    },
    {
      icon: BookOpen,
      title: "Educational Excellence",
      description: "Our curriculum combines play-based learning with structured activities to prepare children for academic success."
    },
    {
      icon: Smile,
      title: "Joyful Learning",
      description: "We believe learning should be fun! Our engaging activities spark curiosity and foster a lifelong love of learning."
    }
  ];

  return (
    <section id="about" className="py-12 sm:py-16 lg:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12 sm:mb-16">
          <div className="inline-flex items-center px-3 sm:px-4 py-2 bg-blue-100 text-blue-800 rounded-full text-xs sm:text-sm font-medium mb-4">
            About Our School
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4 sm:mb-6">
            Building Tomorrow's
            <span className="text-orange-500"> Leaders </span>
            Today
          </h2>
          <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed px-4">
            For over 15 years, we've been dedicated to providing exceptional early childhood education 
            that nurtures each child's unique potential and prepares them for a bright future.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center mb-12 sm:mb-16 lg:mb-20">
          {/* Left - Image */}
          <div className="relative order-2 lg:order-1">
            <img 
              src="public\assets\kids room.jpg"
              alt="Children engaged in learning activities"
              className="w-full h-64 sm:h-80 lg:h-[500px] object-cover rounded-2xl shadow-xl"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-blue-900/20 to-transparent rounded-2xl"></div>
            
            {/* Achievement badge */}
            <div className="absolute top-4 sm:top-6 right-4 sm:right-6 bg-white p-3 sm:p-4 rounded-xl shadow-lg">
              <div className="text-center">
                <div className="text-xl sm:text-2xl font-bold text-orange-500">A+</div>
                <div className="text-xs sm:text-sm text-gray-600">Rating</div>
              </div>
            </div>
          </div>

          {/* Right - Content */}
          <div className="space-y-6 sm:space-y-8 order-1 lg:order-2">
            <div>
              <h3 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">
                Why Choose Our Preschool?
              </h3>
              <p className="text-gray-600 text-base sm:text-lg leading-relaxed mb-6">
                We understand that choosing the right preschool is one of the most important decisions 
                you'll make for your child. Our experienced educators create personalized learning 
                experiences that celebrate each child's individuality while building essential skills.
              </p>
            </div>

            <div className="space-y-4">
              <div className="flex items-start space-x-4">
                <div className="w-5 h-5 sm:w-6 sm:h-6 bg-orange-500 rounded-full flex-shrink-0 mt-1"></div>
                <div>
                  <h4 className="font-semibold text-gray-900 text-sm sm:text-base">Experienced Educators</h4>
                  <p className="text-gray-600 text-sm sm:text-base">Certified teachers with years of early childhood education experience</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-4">
                <div className="w-5 h-5 sm:w-6 sm:h-6 bg-blue-900 rounded-full flex-shrink-0 mt-1"></div>
                <div>
                  <h4 className="font-semibold text-gray-900 text-sm sm:text-base">Small Class Sizes</h4>
                  <p className="text-gray-600 text-sm sm:text-base">Low student-to-teacher ratios ensure personalized attention</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-4">
                <div className="w-5 h-5 sm:w-6 sm:h-6 bg-orange-500 rounded-full flex-shrink-0 mt-1"></div>
                <div>
                  <h4 className="font-semibold text-gray-900 text-sm sm:text-base">Comprehensive Curriculum</h4>
                  <p className="text-gray-600 text-sm sm:text-base">Balanced approach combining academics, arts, and social development</p>
                </div>
              </div>
            </div>

            <button className="bg-blue-900 hover:bg-blue-800 text-white px-6 sm:px-8 py-3 sm:py-4 rounded-xl font-semibold transition-all duration-300 transform hover:scale-105">
              Connect with Us
            </button>
          </div>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {features.map((feature, index) => (
            <div key={index} className="text-center group">
              <div className="w-12 h-12 sm:w-16 sm:h-16 bg-gradient-to-br from-orange-100 to-blue-100 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                <feature.icon className="w-6 h-6 sm:w-8 sm:h-8 text-blue-900" />
              </div>
              <h3 className="text-lg sm:text-xl font-semibold text-gray-900 mb-3">{feature.title}</h3>
              <p className="text-gray-600 leading-relaxed text-sm sm:text-base">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;