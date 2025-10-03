import { motion, useScroll, useTransform } from 'motion/react'
import { ChevronDown } from 'lucide-react'
import { useRef } from 'react'
import logoImage from 'figma:asset/597b2f9c91894cfc39eeb970b98f57a65716f31a.png'
import carImage from 'figma:asset/29b297f378d01b4b8734e2816945141f411fec5a.png'

export function Hero() {
  const containerRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  })
  
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"])
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0])
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.1])

  return (
    <section ref={containerRef} className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background Car Image with Parallax */}
      <motion.div
        className="absolute inset-0 z-0"
        style={{ y, scale }}
      >
        <div 
          className="w-full h-full bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `linear-gradient(rgba(0,0,0,0.4), rgba(0,0,0,0.6)), url(${carImage})`,
          }}
        />
      </motion.div>

      {/* Glassmorphic overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-transparent to-black/80 z-10" />

      {/* Content */}
      <motion.div 
        className="relative z-20 text-center px-6 max-w-6xl mx-auto"
        style={{ opacity }}
      >
        {/* Logo Animation */}
        <motion.div
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="mb-8"
        >
          <img src={logoImage} alt="BOMANI" className="h-20 md:h-32 w-auto mx-auto mb-6" />
        </motion.div>

        {/* Main Tagline */}
        <motion.h1
          className="text-4xl md:text-7xl xl:text-8xl tracking-wider mb-6"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.8 }}
        >
          <span className="bg-gradient-to-r from-white via-blue-200 to-white bg-clip-text text-transparent">
            REDEFINING
          </span>
        </motion.h1>
        
        <motion.h2
          className="text-4xl md:text-7xl xl:text-8xl tracking-wider mb-8"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.1 }}
        >
          <span className="bg-gradient-to-r from-blue-400 via-red-400 to-blue-400 bg-clip-text text-transparent">
            VELOCITY
          </span>
        </motion.h2>

        {/* Subtitle */}
        <motion.p
          className="text-lg md:text-2xl text-gray-300 mb-12 max-w-3xl mx-auto leading-relaxed"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.4 }}
        >
          Where engineering excellence meets artistic vision. 
          Experience the future of automotive perfection.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          className="flex flex-col sm:flex-row gap-6 justify-center items-center"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.7 }}
        >
          <motion.button
            className="px-8 py-4 bg-gradient-to-r from-blue-600 to-red-600 text-white rounded-full text-lg tracking-wide hover:shadow-2xl hover:shadow-blue-500/25 transition-all duration-300 backdrop-blur-sm"
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
          >
            Explore Models
          </motion.button>
          
          <motion.button
            className="px-8 py-4 border border-white/30 text-white rounded-full text-lg tracking-wide hover:bg-white/10 hover:border-white/50 transition-all duration-300 backdrop-blur-sm"
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
          >
            Book Experience
          </motion.button>
        </motion.div>

        {/* Performance Teaser */}
        <motion.div
          className="flex justify-center gap-8 md:gap-16 mt-16 text-center"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 2 }}
        >
          {[
            { value: "0-60", unit: "2.1s", label: "Acceleration" },
            { value: "217", unit: "MPH", label: "Top Speed" },
            { value: "1200", unit: "HP", label: "Power" }
          ].map((stat, index) => (
            <div key={stat.label} className="text-center">
              <motion.div
                className="text-2xl md:text-4xl bg-gradient-to-r from-blue-400 to-red-400 bg-clip-text text-transparent"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 2.2 + index * 0.1, type: "spring" }}
              >
                {stat.value}
              </motion.div>
              <div className="text-lg md:text-xl text-white">{stat.unit}</div>
              <div className="text-sm text-gray-400 tracking-wider">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.5 }}
        style={{ opacity }}
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="flex flex-col items-center text-white/70"
        >
          <span className="text-sm tracking-wider mb-2">DISCOVER MORE</span>
          <ChevronDown size={24} />
        </motion.div>
      </motion.div>

      {/* Ambient lighting effects */}
      <div className="absolute inset-0 z-5 pointer-events-none">
        <div className="absolute top-1/3 left-1/4 w-64 h-64 bg-blue-500/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/3 right-1/4 w-64 h-64 bg-red-500/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
      </div>
    </section>
  )
}