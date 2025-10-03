import { motion, useInView } from 'framer-motion'
import { useRef, useState } from 'react'
import { MapPin, Calendar, Glasses, Users, Car, Star } from 'lucide-react'
import { ImageWithFallback } from './figma/ImageWithFallback'

const experiences = [
  {
    icon: Glasses,
    title: 'Virtual Reality Test Drive',
    description: 'Experience BOMANI performance in immersive VR before you drive',
    features: ['Full 360° cockpit experience', 'Real physics simulation', 'Multiple track options'],
    image: '/images/bomani/WhatsApp Image 2025-08-24 at 09.23.57_7686c048.jpg'
  },
  {
    icon: Car,
    title: 'Private Track Experience',
    description: 'Exclusive access to professional racing circuits worldwide',
    features: ['Professional driver coaching', 'Performance analytics', 'Personalized instruction'],
    image: '/images/bomani/WhatsApp Image 2025-08-24 at 09.23.58_11751b88.jpg'
  },
  {
    icon: Users,
    title: 'Concierge Service',
    description: 'White-glove service from purchase to ownership',
    features: ['24/7 personal concierge', 'Home delivery service', 'Exclusive events access'],
    image: '/images/bomani/WhatsApp Image 2025-08-24 at 09.23.58_3160fe47.jpg'
  }
]

const locations = [
  { city: 'Los Angeles', address: '9200 Sunset Blvd, West Hollywood', status: 'Open Now' },
  { city: 'New York', address: '432 Park Avenue, Manhattan', status: 'Opening Soon' },
  { city: 'Miami', address: '1001 Brickell Bay Dr, Brickell', status: 'Open Now' },
  { city: 'London', address: 'Mayfair District, Bond Street', status: 'Coming 2024' }
]

export function ExperienceCenter() {
  const containerRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(containerRef, { once: true, margin: "-100px" })
  const [selectedExperience, setSelectedExperience] = useState(0)

  return (
    <section id="experience" ref={containerRef} className="py-32 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-black via-gray-900/90 to-black" />
      
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          className="text-center mb-20"
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <motion.h2
            className="text-4xl md:text-6xl tracking-wider mb-6"
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <span className="bg-gradient-to-r from-white via-gray-200 to-white bg-clip-text text-transparent">
              EXPERIENCE
            </span>
            <br />
            <span className="bg-gradient-to-r from-blue-400 via-cyan-400 to-emerald-400 bg-clip-text text-transparent">
              CENTERS
            </span>
          </motion.h2>
          
          <motion.p
            className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed"
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            Immerse yourself in the BOMANI universe. Our flagship experience centers offer 
            unprecedented access to automotive excellence.
          </motion.p>
        </motion.div>

        {/* Experience Types */}
        <div className="grid lg:grid-cols-2 gap-16 mb-20">
          {/* Experience Selection */}
          <motion.div
            className="space-y-6"
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            {experiences.map((experience, index) => {
              const Icon = experience.icon
              const isSelected = selectedExperience === index
              
              return (
                <motion.div
                  key={experience.title}
                  className={`p-6 rounded-2xl border cursor-pointer transition-all duration-500 ${
                    isSelected 
                      ? 'bg-white/10 border-blue-400/50 shadow-lg shadow-blue-500/20' 
                      : 'bg-white/5 border-white/10 hover:border-white/20 hover:bg-white/8'
                  }`}
                  initial={{ opacity: 0, y: 30 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.8 + index * 0.1 }}
                  onClick={() => setSelectedExperience(index)}
                  whileHover={{ scale: 1.02, x: 5 }}
                >
                  <div className="flex items-start space-x-4">
                    <div className={`w-12 h-12 rounded-full p-3 transition-all duration-300 ${
                      isSelected 
                        ? 'bg-blue-500' 
                        : 'bg-gradient-to-r from-blue-500 to-cyan-500'
                    }`}>
                      <Icon className="w-full h-full text-white" />
                    </div>
                    
                    <div className="flex-1">
                      <h3 className={`text-xl tracking-wide mb-2 transition-colors ${
                        isSelected ? 'text-blue-300' : 'text-white'
                      }`}>
                        {experience.title}
                      </h3>
                      
                      <p className="text-gray-300 mb-4 leading-relaxed">
                        {experience.description}
                      </p>
                      
                      <ul className="space-y-2">
                        {experience.features.map((feature, idx) => (
                          <li key={idx} className="flex items-center text-sm text-gray-400">
                            <Star className="w-4 h-4 text-blue-400 mr-2 flex-shrink-0" />
                            {feature}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </motion.div>
              )
            })}
          </motion.div>

          {/* Experience Preview */}
          <motion.div
            className="relative"
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 1 }}
          >
            <div className="sticky top-8">
              <motion.div
                className="aspect-video rounded-2xl overflow-hidden bg-gradient-to-br from-gray-900 to-black border border-white/10"
                key={selectedExperience}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
              >
                <ImageWithFallback
                  src={experiences[selectedExperience].image}
                  alt={experiences[selectedExperience].title}
                  className="w-full h-full object-cover"
                />
                
                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/20" />
                
                {/* Content overlay */}
                <div className="absolute bottom-6 left-6 right-6">
                  <h4 className="text-2xl text-white mb-2">
                    {experiences[selectedExperience].title}
                  </h4>
                  <p className="text-gray-300">
                    {experiences[selectedExperience].description}
                  </p>
                </div>
              </motion.div>
              
              {/* Book Experience Button */}
              <motion.button
                className="w-full mt-6 px-8 py-4 bg-gradient-to-r from-blue-600 to-cyan-600 text-white rounded-2xl tracking-wide hover:shadow-2xl hover:shadow-blue-500/25 transition-all duration-300"
                whileHover={{ scale: 1.02, y: -2 }}
                whileTap={{ scale: 0.98 }}
              >
                Book This Experience
              </motion.button>
            </div>
          </motion.div>
        </div>

        {/* Locations */}
        <motion.div
          className="mt-20"
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 1.4 }}
        >
          <h3 className="text-3xl tracking-wider text-center mb-12">
            <span className="bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
              Global Locations
            </span>
          </h3>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {locations.map((location, index) => (
              <motion.div
                key={location.city}
                className="p-6 rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10 hover:border-white/20 transition-all duration-500 group"
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 1.6 + index * 0.1 }}
                whileHover={{ y: -5, scale: 1.02 }}
              >
                <div className="flex items-center mb-4">
                  <MapPin className="w-6 h-6 text-blue-400 mr-3" />
                  <span className={`text-xs px-2 py-1 rounded-full ${
                    location.status === 'Open Now' 
                      ? 'bg-green-500/20 text-green-400' 
                      : location.status === 'Opening Soon'
                      ? 'bg-yellow-500/20 text-yellow-400'
                      : 'bg-gray-500/20 text-gray-400'
                  }`}>
                    {location.status}
                  </span>
                </div>
                
                <h4 className="text-xl tracking-wide text-white mb-2 group-hover:text-blue-300 transition-colors">
                  {location.city}
                </h4>
                
                <p className="text-gray-400 text-sm leading-relaxed">
                  {location.address}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* CTA Section */}
        <motion.div
          className="text-center mt-20"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 2 }}
        >
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
            <motion.button
              className="px-8 py-4 bg-gradient-to-r from-blue-600 to-cyan-600 text-white rounded-full tracking-wide hover:shadow-2xl hover:shadow-blue-500/25 transition-all duration-300"
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
            >
              <Calendar className="w-5 h-5 inline mr-2" />
              Schedule Visit
            </motion.button>
            
            <motion.button
              className="px-8 py-4 border border-white/30 text-white rounded-full tracking-wide hover:bg-white/10 hover:border-white/50 transition-all duration-300"
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
            >
              Find Nearest Location
            </motion.button>
          </div>
        </motion.div>
      </div>

      {/* Background effects */}
      <div className="absolute top-1/3 left-0 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl" />
      <div className="absolute bottom-1/3 right-0 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl" />
    </section>
  )
}