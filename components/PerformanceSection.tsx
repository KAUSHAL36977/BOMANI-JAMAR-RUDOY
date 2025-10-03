import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { Zap, Gauge, Wind, Trophy } from 'lucide-react'

const performanceStats = [
  {
    icon: Zap,
    value: "1200",
    unit: "HP",
    label: "Peak Power",
    description: "Twin-turbo V8 hybrid engine delivering uncompromising power",
    gradient: "from-yellow-400 to-orange-500"
  },
  {
    icon: Gauge,
    value: "2.1",
    unit: "SEC",
    label: "0-60 MPH",
    description: "Lightning-fast acceleration that defies physics",
    gradient: "from-blue-400 to-cyan-500"
  },
  {
    icon: Wind,
    value: "217",
    unit: "MPH",
    label: "Top Speed",
    description: "Aerodynamic perfection meets unlimited velocity",
    gradient: "from-purple-400 to-pink-500"
  },
  {
    icon: Trophy,
    value: "0.28",
    unit: "CD",
    label: "Drag Coefficient",
    description: "Revolutionary aerodynamics for ultimate efficiency",
    gradient: "from-green-400 to-emerald-500"
  }
]

export function PerformanceSection() {
  const containerRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(containerRef, { once: true, margin: "-100px" })

  return (
    <section id="models" ref={containerRef} className="py-20 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-gradient-to-b from-black via-gray-900/50 to-black" />
      
      {/* Glassmorphic container */}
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
              PURE
            </span>
            <br />
            <span className="bg-gradient-to-r from-blue-400 to-red-400 bg-clip-text text-transparent">
              PERFORMANCE
            </span>
          </motion.h2>
          
          <motion.p
            className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed"
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            Every number tells a story of engineering precision and relentless pursuit of perfection. 
            These aren&apos;t just statistics—they&apos;re promises of an extraordinary driving experience.
          </motion.p>
        </motion.div>

        {/* Performance Grid */}
        <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-8">
          {performanceStats.map((stat, index) => {
            const Icon = stat.icon
            
            return (
              <motion.div
                key={stat.label}
                className="relative group"
                initial={{ opacity: 0, y: 50 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: index * 0.1 + 0.6 }}
                whileHover={{ y: -10 }}
              >
                {/* Glassmorphic Card */}
                <div className="relative p-8 rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10 hover:border-white/20 transition-all duration-500 group-hover:bg-white/10">
                  {/* Gradient glow effect */}
                  <div className={`absolute inset-0 rounded-2xl bg-gradient-to-r ${stat.gradient} opacity-0 group-hover:opacity-20 transition-opacity duration-500 blur-xl`} />
                  
                  {/* Icon */}
                  <motion.div
                    className={`w-16 h-16 mx-auto mb-6 rounded-full bg-gradient-to-r ${stat.gradient} p-4 flex items-center justify-center`}
                    whileHover={{ scale: 1.1, rotate: 360 }}
                    transition={{ duration: 0.6 }}
                  >
                    <Icon className="w-8 h-8 text-white" />
                  </motion.div>

                  {/* Main Value */}
                  <motion.div 
                    className="text-center mb-4"
                    initial={{ scale: 0 }}
                    animate={isInView ? { scale: 1 } : {}}
                    transition={{ delay: index * 0.1 + 1, type: "spring", stiffness: 200 }}
                  >
                    <div className={`text-4xl md:text-5xl bg-gradient-to-r ${stat.gradient} bg-clip-text text-transparent`}>
                      {stat.value}
                    </div>
                    <div className="text-lg text-gray-300 tracking-wider">
                      {stat.unit}
                    </div>
                  </motion.div>

                  {/* Label */}
                  <h3 className="text-xl tracking-wide text-center mb-3 text-white">
                    {stat.label}
                  </h3>

                  {/* Description */}
                  <p className="text-sm text-gray-400 text-center leading-relaxed">
                    {stat.description}
                  </p>

                  {/* Hover line effect */}
                  <motion.div
                    className={`absolute bottom-0 left-0 h-1 bg-gradient-to-r ${stat.gradient} rounded-b-2xl`}
                    initial={{ width: 0 }}
                    whileHover={{ width: "100%" }}
                    transition={{ duration: 0.3 }}
                  />
                </div>
              </motion.div>
            )
          })}
        </div>

        {/* Additional Performance Details */}
        <motion.div
          className="mt-20 text-center"
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 1.2 }}
        >
          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {[
              { label: "Carbon Fiber Body", value: "65% Weight Reduction" },
              { label: "Advanced Traction", value: "All-Wheel Drive" },
              { label: "Braking Distance", value: "100-0 in 94ft" }
            ].map((detail, index) => (
              <motion.div
                key={detail.label}
                className="p-6 rounded-xl bg-white/5 backdrop-blur-sm border border-white/10"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: 1.4 + index * 0.1 }}
                whileHover={{ scale: 1.05 }}
              >
                <div className="text-lg text-white mb-2">{detail.value}</div>
                <div className="text-sm text-gray-400 tracking-wider">{detail.label}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Ambient background effects */}
      <div className="absolute top-1/4 left-0 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-red-500/10 rounded-full blur-3xl" />
    </section>
  )
}