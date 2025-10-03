import { motion, useInView } from 'framer-motion'
import { useRef, useState } from 'react'
import { Cpu, Battery, Shield, Zap, Eye, Wifi } from 'lucide-react'
import { ImageWithFallback } from './figma/ImageWithFallback'

const innovations = [
  {
    id: 'autonomous',
    icon: Eye,
    title: 'Autonomous Intelligence',
    description: 'Level 4 autonomous driving with quantum-enhanced neural networks',
    details: 'Advanced LiDAR array with 360° environmental mapping and predictive path analysis',
    position: { top: '20%', left: '15%' }
  },
  {
    id: 'powertrain',
    icon: Zap,
    title: 'Hybrid Powertrain',
    description: 'Revolutionary twin-turbo V8 hybrid delivering 1200HP',
    details: 'Seamless power delivery with instant torque vectoring and regenerative braking',
    position: { top: '35%', left: '60%' }
  },
  {
    id: 'materials',
    icon: Shield,
    title: 'Aerospace Materials',
    description: 'Carbon fiber monocoque with titanium reinforcement',
    details: 'Military-grade protection with 65% weight reduction compared to traditional materials',
    position: { top: '55%', left: '25%' }
  },
  {
    id: 'connectivity',
    icon: Wifi,
    title: 'Neural Connectivity',
    description: '6G-ready communication with vehicle-to-everything integration',
    details: 'Real-time traffic optimization and predictive maintenance diagnostics',
    position: { top: '25%', left: '75%' }
  },
  {
    id: 'energy',
    icon: Battery,
    title: 'Energy Management',
    description: 'Solid-state battery technology with wireless charging',
    details: '500-mile range with 5-minute ultra-fast charging capability',
    position: { top: '70%', left: '50%' }
  },
  {
    id: 'computing',
    icon: Cpu,
    title: 'Quantum Processing',
    description: 'Next-generation computing for real-time optimization',
    details: 'Quantum-enhanced algorithms for performance and efficiency maximization',
    position: { top: '15%', left: '45%' }
  }
]

export function InnovationShowcase() {
  const containerRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(containerRef, { once: true, margin: "-100px" })
  const [activeInnovation, setActiveInnovation] = useState<string | null>(null)

  return (
    <section id="innovation" ref={containerRef} className="py-32 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-black via-gray-900/80 to-black" />
      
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
            <span className="bg-gradient-to-r from-white via-blue-200 to-white bg-clip-text text-transparent">
              BREAKTHROUGH
            </span>
            <br />
            <span className="bg-gradient-to-r from-blue-400 via-cyan-400 to-purple-400 bg-clip-text text-transparent">
              INNOVATION
            </span>
          </motion.h2>
          
          <motion.p
            className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed"
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            Technology that doesn&apos;t just power the future—it creates it. Explore the revolutionary 
            innovations that make BOMANI the pinnacle of automotive evolution.
          </motion.p>
        </motion.div>

        {/* Interactive Car Showcase */}
        <div className="relative max-w-5xl mx-auto">
          {/* Main Car Image Container */}
          <motion.div
            className="relative aspect-video rounded-2xl overflow-hidden bg-gradient-to-br from-gray-900 to-black border border-white/10"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 1, delay: 0.6 }}
          >
            {/* Car silhouette background */}
            <div className="absolute inset-0 bg-gradient-to-br from-blue-900/20 via-black to-red-900/20" />
            
            {/* Premium car interior image */}
            <ImageWithFallback
              src="/images/bomani/WhatsApp Image 2025-08-24 at 09.23.57_a6563bd0.jpg"
              alt="BOMANI Interior Technology"
              className="w-full h-full object-cover opacity-60"
            />
            
            {/* Overlay gradient */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/40" />

            {/* Interactive Hotspots */}
            {innovations.map((innovation, index) => {
              const Icon = innovation.icon
              const isActive = activeInnovation === innovation.id
              
              return (
                <motion.div
                  key={innovation.id}
                  className="absolute cursor-pointer group"
                  style={{ 
                    top: innovation.position.top, 
                    left: innovation.position.left,
                    transform: 'translate(-50%, -50%)'
                  }}
                  initial={{ opacity: 0, scale: 0 }}
                  animate={isInView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ delay: 0.8 + index * 0.1, duration: 0.5 }}
                  onHoverStart={() => setActiveInnovation(innovation.id)}
                  onHoverEnd={() => setActiveInnovation(null)}
                  whileHover={{ scale: 1.2 }}
                  whileTap={{ scale: 0.9 }}
                >
                  {/* Pulsing ring */}
                  <motion.div
                    className="absolute inset-0 rounded-full border-2 border-blue-400/50"
                    animate={{ 
                      scale: [1, 1.5, 1],
                      opacity: [0.5, 0, 0.5]
                    }}
                    transition={{ 
                      duration: 2, 
                      repeat: Infinity,
                      delay: index * 0.3
                    }}
                  />
                  
                  {/* Main hotspot */}
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center backdrop-blur-xl border transition-all duration-300 ${
                    isActive 
                      ? 'bg-blue-500/80 border-blue-400 scale-125' 
                      : 'bg-white/20 border-white/30 hover:bg-blue-500/60'
                  }`}>
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  
                  {/* Tooltip */}
                  <motion.div
                    className="absolute bottom-16 left-1/2 transform -translate-x-1/2 w-64 p-4 rounded-xl bg-black/90 backdrop-blur-xl border border-white/20 pointer-events-none"
                    initial={{ opacity: 0, y: 10, scale: 0.9 }}
                    animate={{ 
                      opacity: isActive ? 1 : 0,
                      y: isActive ? 0 : 10,
                      scale: isActive ? 1 : 0.9
                    }}
                    transition={{ duration: 0.2 }}
                  >
                    <h4 className="text-white tracking-wide mb-2">
                      {innovation.title}
                    </h4>
                    <p className="text-gray-300 text-sm leading-relaxed">
                      {innovation.description}
                    </p>
                  </motion.div>
                </motion.div>
              )
            })}
          </motion.div>
        </div>

        {/* Innovation Details Grid */}
        <motion.div
          className="mt-20 grid md:grid-cols-2 lg:grid-cols-3 gap-8"
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 1.4 }}
        >
          {innovations.map((innovation, index) => {
            const Icon = innovation.icon
            
            return (
              <motion.div
                key={innovation.id}
                className="p-6 rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10 hover:border-white/20 transition-all duration-500 group"
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 1.6 + index * 0.1 }}
                whileHover={{ y: -5, scale: 1.02 }}
              >
                <div className="w-12 h-12 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 p-3 mb-4 group-hover:scale-110 transition-transform duration-300">
                  <Icon className="w-full h-full text-white" />
                </div>
                
                <h3 className="text-xl tracking-wide mb-3 text-white group-hover:text-blue-300 transition-colors">
                  {innovation.title}
                </h3>
                
                <p className="text-gray-300 text-sm leading-relaxed mb-3">
                  {innovation.description}
                </p>
                
                <p className="text-xs text-blue-400 tracking-wider">
                  {innovation.details}
                </p>
              </motion.div>
            )
          })}
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          className="text-center mt-20"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 2 }}
        >
          <motion.button
            className="px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-full tracking-wide hover:shadow-2xl hover:shadow-blue-500/25 transition-all duration-300"
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
          >
            Explore Full Specifications
          </motion.button>
        </motion.div>
      </div>

      {/* Background effects */}
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 left-0 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl" />
    </section>
  )
}