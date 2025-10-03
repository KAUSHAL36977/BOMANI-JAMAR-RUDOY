import { motion, useScroll, useTransform, useMotionValue, useSpring } from 'framer-motion'
import { ChevronDown, Play } from 'lucide-react'
import { useRef, useState, useEffect } from 'react'
import Image from 'next/image'
import { logoImage, carFrontImage, carSideImage, carProfileImage } from '../lib/images'

const carViews = [
  { name: 'Front', image: carFrontImage, label: 'AGGRESSIVE STANCE' },
  { name: 'Profile', image: carProfileImage, label: 'SCULPTURAL BEAUTY' },
  { name: 'Angle', image: carSideImage, label: 'DYNAMIC PRESENCE' }
]

export function Enhanced3DHero() {
  const containerRef = useRef<HTMLDivElement>(null)
  const [currentView, setCurrentView] = useState(0)
  const [isPlaying, setIsPlaying] = useState(false)
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  })
  
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)
  const springX = useSpring(mouseX, { stiffness: 100, damping: 20 })
  const springY = useSpring(mouseY, { stiffness: 100, damping: 20 })
  
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "30%"])
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0])
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.1])
  
  const rotateX = useTransform(springY, [-0.5, 0.5], [5, -5])
  const rotateY = useTransform(springX, [-0.5, 0.5], [-5, 5])

  const handleMouseMove = (event: React.MouseEvent) => {
    const rect = event.currentTarget.getBoundingClientRect()
    const x = (event.clientX - rect.left - rect.width / 2) / rect.width
    const y = (event.clientY - rect.top - rect.height / 2) / rect.height
    mouseX.set(x)
    mouseY.set(y)
  }

  const handleMouseLeave = () => {
    mouseX.set(0)
    mouseY.set(0)
  }

  // Auto-rotate through views
  useEffect(() => {
    if (isPlaying) {
      const interval = setInterval(() => {
        setCurrentView((prev) => (prev + 1) % carViews.length)
      }, 3000)
      return () => clearInterval(interval)
    }
  }, [isPlaying])

  return (
    <section ref={containerRef} className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Cinematic Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-black via-gray-900/95 to-black" />
      
      {/* Dynamic Grid Background */}
      <div className="absolute inset-0 opacity-10">
        <div 
          className="w-full h-full"
          style={{
            backgroundImage: `
              linear-gradient(rgba(59, 130, 246, 0.1) 1px, transparent 1px),
              linear-gradient(90deg, rgba(59, 130, 246, 0.1) 1px, transparent 1px)
            `,
            backgroundSize: '50px 50px'
          }}
        />
      </div>

      {/* Main Content */}
      <motion.div 
        className="relative z-20 text-center px-6 max-w-7xl mx-auto w-full"
        style={{ opacity }}
      >
        {/* Logo with Premium Animation */}
        <motion.div
          initial={{ opacity: 0, y: -50, scale: 0.8 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 1.2, delay: 0.5, type: "spring" }}
          className="mb-8"
        >
          <div className="relative">
            <Image src={logoImage} alt="BOMANI" width={200} height={80} className="h-16 md:h-24 w-auto mx-auto mb-6" priority />
            <motion.div
              className="absolute inset-0 bg-blue-400/20 blur-2xl rounded-full"
              animate={{ 
                scale: [1, 1.2, 1],
                opacity: [0.3, 0.6, 0.3]
              }}
              transition={{ duration: 4, repeat: Infinity }}
            />
          </div>
        </motion.div>

        {/* Premium Taglines */}
        <motion.div
          className="mb-12"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 1 }}
        >
          <motion.h1
            className="text-5xl md:text-8xl xl:text-9xl tracking-wider mb-4 leading-none"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 1 }}
          >
            <span 
              className="bg-gradient-to-r from-white via-blue-100 to-white bg-clip-text text-transparent"
              style={{ 
                fontFamily: "'Inter', system-ui, -apple-system, sans-serif",
                fontWeight: 800,
                letterSpacing: '0.1em'
              }}
            >
              BEYOND
            </span>
          </motion.h1>
          
          <motion.h2
            className="text-5xl md:text-8xl xl:text-9xl tracking-wider leading-none"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 1.3 }}
          >
            <span 
              className="bg-gradient-to-r from-blue-300 via-gray-200 to-blue-400 bg-clip-text text-transparent"
              style={{ 
                fontFamily: "'Inter', system-ui, -apple-system, sans-serif",
                fontWeight: 600,
                letterSpacing: '0.05em'
              }}
            >
              VELOCITY
            </span>
          </motion.h2>
        </motion.div>

        {/* Interactive 3D Car Display */}
        <motion.div
          className="relative max-w-5xl mx-auto mb-12"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.5, delay: 1.6 }}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          style={{ perspective: "1000px" }}
        >
          <motion.div
            className="relative aspect-video rounded-3xl overflow-hidden bg-gradient-to-br from-gray-900/50 to-black/80 backdrop-blur-xl border border-white/10"
            style={{
              rotateX,
              rotateY,
              transformStyle: "preserve-3d"
            }}
            whileHover={{ scale: 1.02 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
          >
            {/* Car Image with Smooth Transitions */}
            <motion.div
              key={currentView}
              className="absolute inset-0"
              initial={{ opacity: 0, scale: 1.1 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.8 }}
            >
              <Image
                src={carViews[currentView].image}
                alt={`BOMANI ${carViews[currentView].name}`}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              />
              
              {/* Premium Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20" />
              
              {/* Holographic Effect */}
              <motion.div
                className="absolute inset-0 bg-gradient-to-tr from-blue-500/10 via-transparent to-cyan-500/10"
                animate={{
                  opacity: [0.3, 0.7, 0.3],
                }}
                transition={{ duration: 3, repeat: Infinity }}
              />
            </motion.div>

            {/* Interactive Controls */}
            <div className="absolute bottom-6 left-6 right-6 flex justify-between items-end">
              {/* View Labels */}
              <motion.div
                className="text-left"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 2 }}
              >
                <div className="text-2xl text-white tracking-wider mb-1">
                  {carViews[currentView].name.toUpperCase()}
                </div>
                <div className="text-sm text-blue-400 tracking-widest">
                  {carViews[currentView].label}
                </div>
              </motion.div>

              {/* View Selector */}
              <div className="flex space-x-3">
                {carViews.map((view, index) => (
                  <motion.button
                    key={view.name}
                    className={`w-3 h-3 rounded-full border transition-all duration-300 ${
                      currentView === index 
                        ? 'bg-blue-400 border-blue-400 scale-125' 
                        : 'bg-transparent border-white/50 hover:border-white'
                    }`}
                    onClick={() => setCurrentView(index)}
                    whileHover={{ scale: 1.3 }}
                    whileTap={{ scale: 0.9 }}
                  />
                ))}
              </div>

              {/* Play/Pause Control */}
              <motion.button
                className="flex items-center space-x-2 px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full border border-white/20 hover:bg-white/20 transition-all duration-300"
                onClick={() => setIsPlaying(!isPlaying)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Play className={`w-4 h-4 text-white ${isPlaying ? 'animate-pulse' : ''}`} />
                <span className="text-white text-sm tracking-wider">
                  {isPlaying ? 'PAUSE' : 'AUTO'}
                </span>
              </motion.button>
            </div>
          </motion.div>
        </motion.div>

        {/* Premium Performance Stats */}
        <motion.div
          className="flex justify-center gap-8 md:gap-16 mb-12"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 2.2 }}
        >
          {[
            { value: "0-60", unit: "2.1s", label: "Acceleration", color: "from-blue-400 to-cyan-400" },
            { value: "217", unit: "MPH", label: "Top Speed", color: "from-cyan-400 to-purple-400" },
            { value: "1200", unit: "HP", label: "Power", color: "from-purple-400 to-red-400" }
          ].map((stat, index) => (
            <motion.div
              key={stat.label}
              className="text-center group cursor-pointer"
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ delay: 2.4 + index * 0.1, type: "spring", stiffness: 200 }}
              whileHover={{ scale: 1.1, y: -5 }}
            >
              <div className="relative p-6 rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10 group-hover:border-white/30 transition-all duration-300">
                <div className={`text-3xl md:text-5xl bg-gradient-to-r ${stat.color} bg-clip-text text-transparent mb-2`}>
                  {stat.value}
                </div>
                <div className="text-xl md:text-2xl text-white mb-1">{stat.unit}</div>
                <div className="text-sm text-gray-400 tracking-widest uppercase">{stat.label}</div>
                
                {/* Hover glow effect */}
                <motion.div
                  className={`absolute inset-0 rounded-2xl bg-gradient-to-r ${stat.color} opacity-0 group-hover:opacity-20 transition-opacity duration-300 blur-xl`}
                  initial={false}
                />
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Premium CTA Buttons */}
        <motion.div
          className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 2.8 }}
        >
          <motion.button
            className="group relative px-10 py-4 bg-gradient-to-r from-blue-600 via-cyan-600 to-blue-600 text-white rounded-full tracking-wider overflow-hidden"
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
          >
            <span className="relative z-10 text-lg">CONFIGURE YOURS</span>
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-cyan-600 via-blue-600 to-cyan-600"
              initial={{ x: "-100%" }}
              whileHover={{ x: "100%" }}
              transition={{ duration: 0.6 }}
            />
          </motion.button>
          
          <motion.button
            className="group px-10 py-4 border-2 border-white/30 text-white rounded-full tracking-wider hover:bg-white/10 hover:border-white/50 transition-all duration-300 backdrop-blur-sm"
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
          >
            <span className="text-lg">BOOK EXPERIENCE</span>
          </motion.button>
        </motion.div>
      </motion.div>

      {/* Enhanced Scroll Indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 3 }}
        style={{ opacity }}
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="flex flex-col items-center text-white/70 group cursor-pointer"
        >
          <span className="text-sm tracking-wider mb-3 group-hover:text-white transition-colors">DISCOVER MORE</span>
          <motion.div
            className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center p-1 group-hover:border-white/60 transition-colors"
            whileHover={{ scale: 1.1 }}
          >
            <motion.div
              className="w-1 h-2 bg-white/50 rounded-full"
              animate={{ y: [0, 6, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            />
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Premium Ambient Lighting */}
      <div className="absolute inset-0 z-5 pointer-events-none">
        <motion.div 
          className="absolute top-1/3 left-1/4 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl"
          animate={{ 
            scale: [1, 1.2, 1],
            opacity: [0.2, 0.4, 0.2]
          }}
          transition={{ duration: 8, repeat: Infinity }}
        />
        <motion.div 
          className="absolute bottom-1/3 right-1/4 w-96 h-96 bg-cyan-500/20 rounded-full blur-3xl"
          animate={{ 
            scale: [1.2, 1, 1.2],
            opacity: [0.4, 0.2, 0.4]
          }}
          transition={{ duration: 8, repeat: Infinity, delay: 2 }}
        />
      </div>
    </section>
  )
}