import React, { useState } from "react";
import {
  Clock,
  Users,
  Palette,
  Music,
  BookOpen,
  Gamepad2,
  X,
} from "lucide-react";
// import ProgramModel from "./ProgramModel.jsx";
import {
  Description,
  Dialog,
  DialogPanel,
  DialogTitle,
} from "@headlessui/react";

const Programs = () => {
  let [isOpen, setIsOpen] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const handleModal = () => {
    setIsModalOpen(!isModalOpen);
  };
  const programs = [
    {
      title: "Toddler Program",
      age: "18 months - 3 years",
      time: "8:00 AM - 12:00 PM",
      students: "6-8 children",
      color: "orange",
      image:
        "https://images.pexels.com/photos/8613103/pexels-photo-8613103.jpeg?auto=compress&cs=tinysrgb&w=600",
      features: [
        "Sensory Play",
        "Language Development",
        "Social Skills",
        "Motor Skills",
      ],
    },
    {
      title: "Preschool Program",
      age: "3 - 4 years",
      time: "8:00 AM - 3:00 PM",
      students: "8-12 children",
      color: "blue",
      image: "/assets/kid bikes.jpg",
      features: [
        "Pre-Reading Skills",
        "Math Concepts",
        "Science Exploration",
        "Creative Arts",
      ],
    },
    {
      title: "Pre-K Program",
      age: "4 - 5 years",
      time: "8:00 AM - 3:30 PM",
      students: "10-15 children",
      color: "orange",
      image:
        "https://images.pexels.com/photos/8613092/pexels-photo-8613092.jpeg?auto=compress&cs=tinysrgb&w=600",
      features: [
        "Kindergarten Prep",
        "Advanced Literacy",
        "Problem Solving",
        "Leadership Skills",
      ],
    },
  ];

  const activities = [
    {
      icon: Palette,
      name: "Arts & Crafts",
      description: "Creative expression through various art mediums",
    },
    {
      icon: Music,
      name: "Music & Movement",
      description: "Rhythm, singing, and musical instrument exploration",
    },
    {
      icon: BookOpen,
      name: "Story Time",
      description: "Building literacy through engaging storytelling",
    },
    {
      icon: Gamepad2,
      name: "Educational Games",
      description: "Learning through fun, interactive play",
    },
  ];

  return (
    <section id="programs" className="py-12 sm:py-16 lg:py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12 sm:mb-16">
          <div className="inline-flex items-center px-3 sm:px-4 py-2 bg-orange-100 text-orange-800 rounded-full text-xs sm:text-sm font-medium mb-4">
            Our Programs
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4 sm:mb-6">
            Age-Appropriate
            <span className="text-blue-900"> Learning </span>
            Programs
          </h2>
          <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed px-4">
            Our carefully designed programs cater to different developmental
            stages, ensuring each child receives the right level of challenge
            and support.
          </p>
        </div>

        {/* Programs Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 mb-12 sm:mb-16 lg:mb-20">
          {programs.map((program, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300 group"
            >
              <div className="relative h-40 sm:h-48 overflow-hidden">
                <img
                  src={program.image}
                  alt={program.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div
                  className={`absolute top-3 sm:top-4 left-3 sm:left-4 px-2 sm:px-3 py-1 rounded-full text-white text-xs sm:text-sm font-medium ${
                    program.color === "orange" ? "bg-orange-500" : "bg-blue-900"
                  }`}
                >
                  {program.age}
                </div>
              </div>

              <div className="p-4 sm:p-6">
                <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-4">
                  {program.title}
                </h3>

                <div className="space-y-3 mb-6">
                  <div className="flex items-center text-gray-600 text-sm sm:text-base">
                    <Clock className="w-4 h-4 sm:w-5 sm:h-5 mr-3 text-orange-500" />
                    <span>{program.time}</span>
                  </div>
                  <div className="flex items-center text-gray-600 text-sm sm:text-base">
                    <Users className="w-4 h-4 sm:w-5 sm:h-5 mr-3 text-blue-900" />
                    <span>{program.students}</span>
                  </div>
                </div>

                <div className="mb-6">
                  <h4 className="font-semibold text-gray-900 mb-3 text-sm sm:text-base">
                    Program Highlights:
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {program.features.map((feature, idx) => (
                      <div
                        key={idx}
                        className="flex items-center text-xs sm:text-sm text-gray-600"
                      >
                        <div
                          className={`w-2 h-2 rounded-full mr-2 ${
                            program.color === "orange"
                              ? "bg-orange-500"
                              : "bg-blue-900"
                          }`}
                        ></div>
                        {feature}
                      </div>
                    ))}
                  </div>
                </div>

                <button
                  className={`w-full py-3 rounded-xl font-semibold transition-all duration-300 text-sm sm:text-base ${
                    program.color === "orange"
                      ? "bg-orange-500 hover:bg-orange-600 text-white"
                      : "bg-blue-900 hover:bg-blue-800 text-white"
                  }`}
                  onClick={() => setIsOpen(true)}
                >
                  Learn More
                </button>
                <Dialog
                  open={isOpen}
                  onClose={() => setIsOpen(false)}
                  className="relative z-50 "
                >
                  <div className="fixed inset-0 flex w-screen items-center justify-center p-4">
                    <DialogPanel className="max-w-lg space-y-4 border bg-white/60 p-12 z-50">
                      <DialogTitle className="">
                        <div className="flex justify-end gap-4">
                          <button onClick={() => setIsOpen(false)}>
                            <X size={30}/>
                          </button>
                        </div>
                        <ul className="mt-10 flex flex-col gap-5">
                          <li>
                            - Activities like painting, coloring, play dough,
                            and music help children explore their imagination
                            and develop fine motor skills
                          </li>
                          <li>
                            - Story time, rhyming games, letter recognition, and
                            simple vocabulary-building foster early
                            communication and reading skills.
                          </li>
                          <li>
                            - Sorting objects by color or shape, counting
                            exercises, puzzles, and pattern games encourage
                            logical thinking and number sense.
                          </li>
                          <li>
                            Outdoor play, obstacle courses, dance, and basic
                            exercises improve coordination, balance, and gross
                            motor skills.
                          </li>
                          <li>
                            Group activities, role-playing, sharing games, and
                            daily routines support cooperation, empathy, and
                            self-regulation.
                          </li>
                        </ul>
                      </DialogTitle>
                      <p className="font-bold">
                        Make a call for More information about the Programme
                      </p>
                    </DialogPanel>
                  </div>
                </Dialog>
              </div>
            </div>
          ))}
        </div>

        {/* Activities Section */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 lg:p-12 shadow-lg">
          <div className="text-center mb-8 sm:mb-12">
            <h3 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">
              Daily Activities & Enrichment
            </h3>
            <p className="text-gray-600 text-base sm:text-lg max-w-2xl mx-auto">
              Our comprehensive curriculum includes a variety of engaging
              activities designed to develop different skills and interests.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            {activities.map((activity, index) => (
              <div key={index} className="text-center group">
                <div className="w-16 h-16 sm:w-20 sm:h-20 bg-gradient-to-br from-orange-100 to-blue-100 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                  <activity.icon className="w-8 h-8 sm:w-10 sm:h-10 text-blue-900" />
                </div>
                <h4 className="text-lg sm:text-xl font-semibold text-gray-900 mb-2">
                  {activity.name}
                </h4>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {activity.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Programs;
