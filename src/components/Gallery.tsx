import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Camera, X, Filter, ArrowRight, Eye } from 'lucide-react';
import { Button } from './ui/button';

// Import ThynkEra images
import classroomImage1 from 'figma:asset/669d2e2c0315dfc852508ec204d076285f352456.png';
import studentImage from 'figma:asset/647915c984d10a973689db17860cfc32e3c8ded2.png';
import codingClassImage from 'figma:asset/0c13c82c8208c048ec86c9d6ac9a4564f33f3436.png';
import electronicsLabImage from 'figma:asset/59700b688eacf63114edb41ea95c3e52aed1e45f.png';
import classroomStudentsImage from 'figma:asset/3c72e74c8adcb2240046c067896cadfe7e6563b7.png';
import designSessionImage from 'figma:asset/208df6b1a82744c8d77d020c8ee9cc4b01302f2a.png';
import physicsLabImage from 'figma:asset/58e4afed904a943d1221b67568d97bb1d6af2e6a.png';
import mentoringSessionImage from 'figma:asset/71e88e127c04e81c43f93859e71e4efdda7d4018.png';
import engineeringProjectImage from 'figma:asset/53127fbef157eb9d6b32df61f3f58756cc15f839.png';
import collaborativeElectronicsImage from 'figma:asset/7eb228f03aac686b98eb68afaf47d5f03f9acde3.png';
import scienceExperimentImage from 'figma:asset/f798f910d10cc0f9e9f7521a1f2e0e7df19e2064.png';
import handsOnElectronicsImage from 'figma:asset/9a3009ab7d49921fc78655abbbf95d47003d5edd.png';

const Gallery = () => {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedImage, setSelectedImage] = useState<any>(null);

  const categories = ['All', 'Classrooms', 'Students', 'Coding Sessions', 'Robotics Lab', 'Design Studio', 'STEM Activities', 'Mentoring', 'Engineering Projects', 'Science Experiments'];

  const galleryImages = [
    {
      src: classroomImage1,
      title: "Interactive Learning Environment",
      category: "Classrooms",
      description: "Students engaged in hands-on learning with personalized guidance from our expert instructors in our modern classroom setting."
    },
    {
      src: studentImage,
      title: "Creative Learning Experience",
      category: "Students",
      description: "Our students explore innovative learning approaches with engaging activities that make education fun and memorable."
    },
    {
      src: codingClassImage,
      title: "Collaborative Coding Session",
      category: "Coding Sessions",
      description: "Students working together on programming projects with instructor guidance, developing real-world coding skills in a supportive environment."
    },
    {
      src: electronicsLabImage,
      title: "Electronics & Robotics Workshop",
      category: "Robotics Lab",
      description: "Students building and programming electronic circuits and robotics projects with hands-on guidance from expert mentors."
    },
    {
      src: classroomStudentsImage,
      title: "Interactive Classroom Learning",
      category: "Classrooms",
      description: "Engaged students in our vibrant classroom environment with colorful educational displays and collaborative learning atmosphere."
    },
    {
      src: designSessionImage,
      title: "Creative Design & Innovation",
      category: "Design Studio",
      description: "Students developing their creative and design thinking skills through hands-on drawing and conceptual development sessions."
    },
    {
      src: physicsLabImage,
      title: "Hands-On Physics Experiments",
      category: "STEM Activities",
      description: "Students conducting engaging physics experiments with balloons and interactive materials, exploring scientific concepts through practical application."
    },
    {
      src: mentoringSessionImage,
      title: "One-on-One Robotics Mentoring",
      category: "Mentoring",
      description: "Personalized instruction where students receive dedicated guidance on robotics projects, fostering deep understanding through individual attention."
    },
    {
      src: engineeringProjectImage,
      title: "Collaborative Engineering Lab",
      category: "Engineering Projects",
      description: "Students working together on engineering challenges, building and testing electronic circuits while developing teamwork and problem-solving skills."
    },
    {
      src: collaborativeElectronicsImage,
      title: "Team Electronics Development",
      category: "Engineering Projects",
      description: "Students collaborating intensively on advanced electronics projects, combining individual expertise to create innovative circuit designs and prototypes."
    },
    {
      src: scienceExperimentImage,
      title: "Interactive Science Demonstrations",
      category: "Science Experiments",
      description: "Engaging science demonstrations where instructors showcase fascinating experiments, inspiring students to explore scientific principles through hands-on discovery."
    },
    {
      src: handsOnElectronicsImage,
      title: "Peer-to-Peer Electronics Learning",
      category: "Robotics Lab",
      description: "Students learning through peer collaboration, working together on electronics projects and sharing knowledge in our collaborative learning environment."
    }
  ];

  const filteredImages = selectedCategory === 'All' 
    ? galleryImages 
    : galleryImages.filter(img => img.category === selectedCategory);

  return (
    <section className="py-20 bg-gradient-to-b from-[#152238] to-[#001F54] relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-32 left-16 w-72 h-72 bg-[#FFD700]/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-32 right-16 w-96 h-96 bg-[#FF6A00]/5 rounded-full blur-3xl"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center space-x-2 bg-[#FFD700]/10 backdrop-blur-sm border border-[#FFD700]/20 rounded-full px-6 py-3 mb-6"
          >
            <Camera className="w-5 h-5 text-[#FFD700]" />
            <span className="text-[#FFD700] font-medium">Gallery</span>
          </motion.div>

          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
            Innovative Classrooms &
            <span className="block bg-gradient-to-r from-[#FFD700] to-[#FF6A00] bg-clip-text text-transparent">
              Student Projects
            </span>
          </h2>

          <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            Photos of innovative classrooms and students developing projects that showcase 
            real-world learning and creative problem-solving in action.
          </p>
        </motion.div>

        {/* Filter Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-wrap justify-center gap-4 mb-12"
        >
          {categories.map((category, index) => (
            <motion.button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-6 py-3 rounded-full font-medium transition-all duration-300 ${
                selectedCategory === category
                  ? 'bg-gradient-to-r from-[#FFD700] to-[#FF6A00] text-white shadow-lg'
                  : 'bg-white/10 text-gray-300 hover:bg-white/20 hover:text-[#FFD700]'
              }`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
            >
              <Filter className="w-4 h-4 inline mr-2" />
              {category}
            </motion.button>
          ))}
        </motion.div>

        {/* Gallery Grid */}
        <motion.div 
          layout
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence>
            {filteredImages.map((image, index) => (
              <motion.div
                key={`${image.category}-${index}`}
                layout
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="group cursor-pointer"
                onClick={() => setSelectedImage(image)}
                whileHover={{ y: -10 }}
              >
                <div className="relative bg-white/5 backdrop-blur-lg border border-white/10 rounded-3xl overflow-hidden h-80 group-hover:border-[#FFD700]/50 transition-all duration-500">
                  {/* Image */}
                  <div className="relative h-64 overflow-hidden">
                    <img
                      src={image.src}
                      alt={image.title}
                      className="w-full h-full object-cover transition-all duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-all duration-300"></div>
                    
                    {/* Hover Overlay */}
                    <motion.div
                      initial={{ opacity: 0 }}
                      whileHover={{ opacity: 1 }}
                      className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex items-center justify-center"
                    >
                      <div className="p-4 bg-white/10 backdrop-blur-sm rounded-full border border-white/20">
                        <Eye className="w-8 h-8 text-[#FFD700]" />
                      </div>
                    </motion.div>

                    {/* Category Badge */}
                    <div className="absolute top-4 left-4 bg-gradient-to-r from-[#FFD700] to-[#FF6A00] px-3 py-1 rounded-full">
                      <span className="text-white text-sm font-medium">{image.category}</span>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-white mb-2 group-hover:text-[#FFD700] transition-colors">
                      {image.title}
                    </h3>
                    <p className="text-gray-400 text-sm leading-relaxed">
                      {image.description}
                    </p>
                  </div>

                  {/* Glow Effect */}
                  <div className="absolute inset-0 bg-gradient-to-r from-[#FFD700]/5 to-[#FF6A00]/5 rounded-3xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10"></div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-center mt-16"
        >
          <div className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-3xl p-8">
            <h3 className="text-3xl font-bold text-white mb-4">
              Want to See More?
            </h3>
            <p className="text-gray-300 mb-8 max-w-2xl mx-auto">
              Visit our campus for a personalized tour and experience our world-class facilities firsthand. 
              See where innovation meets education.
            </p>
            
            <Button
              size="lg"
              className="bg-gradient-to-r from-[#FFD700] to-[#FF6A00] hover:from-[#FFB400] hover:to-[#FF6A00] text-[#001F54] font-semibold px-8 py-4 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 group"
            >
              Schedule Campus Tour
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
          </div>
        </motion.div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/90 backdrop-blur-lg z-50 flex items-center justify-center p-4"
            onClick={() => setSelectedImage(null)}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="relative max-w-4xl w-full bg-white/10 backdrop-blur-lg border border-white/20 rounded-3xl overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedImage(null)}
                className="absolute top-4 right-4 z-10 p-2 bg-black/50 rounded-full text-white hover:bg-black/70 transition-all"
              >
                <X className="w-6 h-6" />
              </button>

              {/* Image */}
              <div className="relative">
                <img
                  src={selectedImage.src}
                  alt={selectedImage.title}
                  className="w-full h-96 object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
              </div>

              {/* Content */}
              <div className="p-8">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-3xl font-bold text-white">{selectedImage.title}</h3>
                  <div className="bg-gradient-to-r from-[#FFD700] to-[#FF6A00] px-4 py-2 rounded-full">
                    <span className="text-white font-medium">{selectedImage.category}</span>
                  </div>
                </div>
                <p className="text-gray-300 text-lg leading-relaxed">
                  {selectedImage.description}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Gallery;