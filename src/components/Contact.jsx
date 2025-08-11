import React, { useState } from "react";
import { MapPin, Phone, Mail, Clock, Send, Calendar } from "lucide-react";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    childAge: "",
    program: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission here
    console.log("Form submitted:", formData);
  };

  const contactInfo = [
    {
      icon: MapPin,
      title: "Visit Us",
      details: ["T-229 NR. Parampuri, Uttam Nagar", "New Delhi, 110059"],
      color: "orange",
    },
    {
      icon: Phone,
      title: "Call Us",
      details: ["91-7065122306, 7217680457", "Mon-Fri: 7:00 AM - 6:00 PM"],
      color: "blue",
    },
    {
      icon: Mail,
      title: "Email Us",
      details: ["sarvprathamofficial@gmail.com"],
      color: "orange",
    },
    {
      icon: Clock,
      title: "School Hours",
      details: ["Monday - Friday", "7:00 AM - 6:00 PM"],
      color: "blue",
    },
  ];

  return (
    <section id="contact" className="py-12 sm:py-16 lg:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12 sm:mb-16">
          <div className="inline-flex items-center px-3 sm:px-4 py-2 bg-blue-100 text-blue-800 rounded-full text-xs sm:text-sm font-medium mb-4">
            Get In Touch
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4 sm:mb-6">
            Ready to
            <span className="text-orange-500"> Start </span>
            Your Child's Journey?
          </h2>
          <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed px-4">
            We'd love to meet you and your child! Schedule a tour, ask
            questions, or learn more about our enrollment process.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16">
          {/* Contact Form */}
          <div className="bg-gray-50 rounded-3xl p-6 sm:p-8 lg:p-10">
            <div className="mb-6 sm:mb-8">
              <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-4">
                Send Us a Message
              </h3>
              <p className="text-gray-600 text-sm sm:text-base">
                Fill out the form below and we'll get back to you within 24
                hours.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
                <div>
                  <label
                    htmlFor="name"
                    className="block text-sm font-medium text-gray-700 mb-2"
                  >
                    Parent Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-3 sm:px-4 py-2 sm:py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all duration-200 text-sm sm:text-base"
                    placeholder="Your full name"
                  />
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-medium text-gray-700 mb-2"
                  >
                    Email Address *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-3 sm:px-4 py-2 sm:py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all duration-200 text-sm sm:text-base"
                    placeholder="your.email@example.com"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
                <div>
                  <label
                    htmlFor="phone"
                    className="block text-sm font-medium text-gray-700 mb-2"
                  >
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full px-3 sm:px-4 py-2 sm:py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all duration-200 text-sm sm:text-base"
                    placeholder="(91) 8368999687"
                  />
                </div>

                <div>
                  <label
                    htmlFor="childAge"
                    className="block text-sm font-medium text-gray-700 mb-2"
                  >
                    Child's Age
                  </label>
                  <select
                    id="childAge"
                    name="childAge"
                    value={formData.childAge}
                    onChange={handleChange}
                    className="w-full px-3 sm:px-4 py-2 sm:py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all duration-200 text-sm sm:text-base"
                  >
                    <option value="">Select age</option>
                    <option value="18months-2years">18 months - 2 years</option>
                    <option value="2-3years">2 - 3 years</option>
                    <option value="3-4years">3 - 4 years</option>
                    <option value="4-5years">4 - 5 years</option>
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="program"
                  className="block text-sm font-medium text-gray-700 mb-2"
                >
                  Program Interest
                </label>
                <select
                  id="program"
                  name="program"
                  value={formData.program}
                  onChange={handleChange}
                  className="w-full px-3 sm:px-4 py-2 sm:py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all duration-200 text-sm sm:text-base"
                >
                  <option value="">Select a program</option>
                  <option value="toddler">Toddler Program</option>
                  <option value="preschool">Preschool Program</option>
                  <option value="prek">Pre-K Program</option>
                  <option value="summer">Summer Program</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="block text-sm font-medium text-gray-700 mb-2"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={4}
                  className="w-full px-3 sm:px-4 py-2 sm:py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all duration-200 resize-none text-sm sm:text-base"
                  placeholder="Tell us about your child or any questions you have..."
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full bg-orange-500 hover:bg-orange-600 text-white px-6 sm:px-8 py-3 sm:py-4 rounded-xl font-semibold text-base sm:text-lg transition-all duration-300 transform hover:scale-105 flex items-center justify-center"
              >
                <Send className="w-4 h-4 sm:w-5 sm:h-5 mr-2" />
                Send Message
              </button>
            </form>
          </div>

          {/* Contact Information */}
          <div className="space-y-6 sm:space-y-8">
            <div>
              <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-4 sm:mb-6">
                Get In Touch
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2 gap-4 sm:gap-6">
                {contactInfo.map((info, index) => (
                  <div
                    key={index}
                    className="bg-white p-4 sm:p-6 rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300"
                  >
                    <div
                      className={`w-10 h-10 sm:w-12 sm:h-12 rounded-xl flex items-center justify-center mb-3 sm:mb-4 ${
                        info.color === "orange"
                          ? "bg-orange-100"
                          : "bg-blue-100"
                      }`}
                    >
                      <info.icon
                        className={`w-5 h-5 sm:w-6 sm:h-6 ${
                          info.color === "orange"
                            ? "text-orange-500"
                            : "text-blue-900"
                        }`}
                      />
                    </div>
                    <h4 className="font-semibold text-gray-900 mb-2 text-sm sm:text-base">
                      {info.title}
                    </h4>
                    {info.details.map((detail, idx) => (
                      <p key={idx} className="text-gray-600 text-xs sm:text-sm">
                        {detail}
                      </p>
                    ))}
                  </div>
                ))}
              </div>
            </div>

            {/* CTA Section */}
            <div className="bg-gradient-to-br from-orange-500 to-blue-900 rounded-3xl p-6 sm:p-8 text-white">
              <div className="text-center">
                <Calendar className="w-10 h-10 sm:w-12 sm:h-12 mx-auto mb-4 opacity-90" />
                <h3 className="text-xl sm:text-2xl font-bold mb-4">
                  Schedule a Tour
                </h3>
                <p className="mb-6 opacity-90 text-sm sm:text-base">
                  See our facilities, meet our teachers, and experience the
                  warm, nurturing environment your child will love.
                </p>
                <button className="bg-white text-blue-900 hover:bg-gray-100 px-6 sm:px-8 py-2 sm:py-3 rounded-xl font-semibold transition-all duration-300 transform hover:scale-105 text-sm sm:text-base">
                  Book Your Visit
                </button>
              </div>
            </div>

            {/* Map Placeholder */}
            <div className="bg-gray-200 rounded-2xl h-48 sm:h-64 flex items-center justify-center">
              <div className="text-center text-gray-500">
                <MapPin className="w-10 h-10 sm:w-12 sm:h-12 mx-auto mb-2" />
                <p className="font-medium text-sm sm:text-base">
                  Interactive Map
                </p>
                <p className="text-xs sm:text-sm">
                  123 Learning Lane, Sunshine City
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
