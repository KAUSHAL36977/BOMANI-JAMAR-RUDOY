import { motion, useInView, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { Calendar, Award, Zap, Globe, Users, Rocket } from 'lucide-react'

const timelineEvents = [
  {
    year: '2018',
    title: 'Genesis of Vision',
    description: 'BOMANI was born from a revolutionary idea: to create automotive perfection that transcends conventional boundaries.',
    icon: Rocket,
    details: 'Founded by visionary engineers with backgrounds from Tesla, McLaren, and NASA',
    achievement: 'Initial $50M funding secured'
  },
  {
    year: '2019',
    title: 'Engineering Excellence',
    description: 'Our team of world-class engineers began developing proprietary hybrid powertrain technology.',
    icon: Zap,
    details: 'Breakthrough in quantum battery technology and aerodynamic optimization',
    achievement: '127 patents filed'
  },
  {
    year: '2020',
    title: 'Design Innovation',
    description: 'Collaborated with legendary automotive designers to craft a vehicle that redefines beauty and function.',
    icon: Award,
    details: 'Partnership with former Lamborghini and Bugatti design teams',
    achievement: 'Red Dot Design Award'
  },
  {
    year: '2021',
    title: 'Technology Integration',
    description: 'Advanced AI systems and autonomous driving capabilities integrated with uncompromising performance.',
    icon: Globe,
    details: 'Level 4 autonomous driving with quantum neural networks',
    achievement: '1200HP hybrid achieved'
  },
  {
    year: '2022',
    title: 'Global Expansion',
    description: 'BOMANI experience centers opened in key luxury markets worldwide.',
    icon: Users,
    details: 'Beverly Hills, Manhattan, Monaco, and Dubai locations',
    achievement: '10,000+ reservations'
  },
  {
    year: '2024',
    title: 'Future Realized',
    description: 'The first BOMANI vehicles roll off our state-of-the-art production facility.',
    icon: Calendar,
    details: 'Limited production of 500 units annually with bespoke customization',
    achievement: 'Production commenced'
  }
]

export function BrandStoryTimeline() {
  const containerRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(containerRef, { once: true, margin: "-100px" })
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  })
  
  const timelineProgress = useTransform(scrollYProgress, [0.2, 0.8], [0, 1])

  return (
    <section ref={containerRef} className="py-32 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-black via-gray-900/90 to-black" />
      
      {/* Animated background pattern */}
      <motion.div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: `
            radial-gradient(circle at 25% 25%, rgba(59, 130, 246, 0.3) 0%, transparent 70%),
            radial-gradient(circle at 75% 75%, rgba(139, 92, 246, 0.3) 0%, transparent 70%)
          `
        }}
        animate={{
          backgroundPosition: ['0% 0%', '100% 100%'],
        }}
        transition={{ duration: 20, repeat: Infinity, repeatType: 'reverse' }}
      />
      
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
            style={{ fontFamily: "'Inter', system-ui, sans-serif", fontWeight: 800 }}
          >
            <span className="bg-gradient-to-r from-white via-blue-200 to-white bg-clip-text text-transparent">
              OUR
            </span>
            <br />
            <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent">
              JOURNEY
            </span>
          </motion.h2>
          
          <motion.p
            className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed"
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            From revolutionary concept to automotive reality. Discover the passion, 
            innovation, and relentless pursuit of perfection that defines BOMANI.
          </motion.p>
        </motion.div>

        {/* Timeline Container */}
        <div className="relative">
          {/* Central Timeline Line */}
          <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-transparent via-blue-500/50 to-transparent" />
          
          {/* Progress Indicator */}
          <motion.div
            className="absolute left-1/2 transform -translate-x-1/2 w-1 bg-gradient-to-b from-blue-400 to-cyan-400 origin-top"
            style={{ 
              scaleY: timelineProgress,
              height: '100%'
            }}
          />

          {/* Timeline Events */}
          <div className="space-y-24">
            {timelineEvents.map((event, index) => {
              const Icon = event.icon
              const isEven = index % 2 === 0
              
              return (
                <motion.div
                  key={event.year}
                  className={`relative flex items-center ${
                    isEven ? 'justify-start' : 'justify-end'
                  }`}
                  initial={{ opacity: 0, x: isEven ? -100 : 100 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.8, delay: index * 0.2 }}
                >
                  {/* Content Card */}
                  <motion.div
                    className={`w-full max-w-lg ${isEven ? 'mr-8' : 'ml-8'}`}
                    whileHover={{ scale: 1.02, y: -5 }}
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  >
                    <div className="p-8 rounded-3xl bg-white/5 backdrop-blur-xl border border-white/10 hover:border-white/20 transition-all duration-500 group">
                      {/* Year Badge */}
                      <motion.div
                        className="inline-block px-4 py-2 rounded-full bg-gradient-to-r from-blue-600 to-cyan-600 text-white tracking-widest mb-6"
                        initial={{ scale: 0 }}
                        animate={isInView ? { scale: 1 } : {}}
                        transition={{ delay: index * 0.2 + 0.5, type: "spring" }}
                      >
                        {event.year}
                      </motion.div>
                      
                      {/* Title */}
                      <h3 className="text-2xl tracking-wide text-white mb-4 group-hover:text-blue-300 transition-colors">
                        {event.title}
                      </h3>
                      
                      {/* Description */}
                      <p className="text-gray-300 leading-relaxed mb-4">
                        {event.description}
                      </p>
                      
                      {/* Details */}
                      <p className="text-sm text-blue-400 mb-4 tracking-wider">
                        {event.details}
                      </p>
                      
                      {/* Achievement */}
                      <div className="flex items-center space-x-2 text-sm text-green-400">
                        <Award className="w-4 h-4" />
                        <span>{event.achievement}</span>
                      </div>
                      
                      {/* Hover glow effect */}
                      <motion.div
                        className="absolute inset-0 rounded-3xl bg-gradient-to-r from-blue-500/10 to-cyan-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-xl"
                        initial={false}
                      />
                    </div>
                  </motion.div>

                  {/* Central Icon */}
                  <motion.div
                    className="absolute left-1/2 transform -translate-x-1/2 w-16 h-16 rounded-full bg-gradient-to-r from-blue-600 to-cyan-600 flex items-center justify-center border-4 border-black z-10"
                    initial={{ scale: 0, rotate: -180 }}
                    animate={isInView ? { scale: 1, rotate: 0 } : {}}
                    transition={{ delay: index * 0.2 + 0.3, type: "spring", stiffness: 200 }}
                    whileHover={{ scale: 1.2, rotate: 360 }}
                  >
                    <Icon className="w-8 h-8 text-white" />
                  </motion.div>

                  {/* Connection Line */}
                  <motion.div
                    className={`absolute top-1/2 w-8 h-1 bg-gradient-to-r from-blue-400 to-cyan-400 ${
                      isEven 
                        ? 'left-1/2 transform -translate-y-1/2 ml-8' 
                        : 'right-1/2 transform -translate-y-1/2 mr-8'
                    }`}
                    initial={{ scaleX: 0 }}
                    animate={isInView ? { scaleX: 1 } : {}}
                    transition={{ delay: index * 0.2 + 0.6, duration: 0.5 }}
                  />
                </motion.div>
              )
            })}
          </div>
        </div>

        {/* Quote Section */}
        <motion.div
          className="mt-32 text-center"
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 1.5 }}
        >
          <div className="max-w-4xl mx-auto">
            <blockquote className="text-2xl md:text-4xl text-gray-300 italic mb-8 leading-relaxed">
              &ldquo;We don&apos;t just build cars. We craft the future of human mobility, 
              where technology serves beauty, and performance serves purpose.&rdquo;
            </blockquote>
            <div className="flex flex-col items-center">
              <div className="w-16 h-16 rounded-full bg-gradient-to-r from-blue-600 to-cyan-600 mb-4 flex items-center justify-center">
                <Users className="w-8 h-8 text-white" />
              </div>
              <div className="text-white tracking-widest">ALEXANDER CHEN</div>
              <div className="text-gray-400 text-sm tracking-wider">Founder & Chief Visionary</div>
            </div>
          </div>
        </motion.div>

        {/* Statistics */}
        <motion.div
          className="mt-20 grid md:grid-cols-4 gap-8"
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 1.8 }}
        >
          {[
            { value: '127', label: 'Patents Filed', suffix: '+' },
            { value: '6', label: 'Years Development', suffix: '' },
            { value: '500', label: 'Annual Production', suffix: '' },
            { value: '15', label: 'Countries Worldwide', suffix: '+' }
          ].map((stat, index) => (
            <motion.div
              key={stat.label}
              className="text-center p-6 rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10 hover:border-white/20 transition-all duration-500"
              initial={{ scale: 0 }}
              animate={isInView ? { scale: 1 } : {}}
              transition={{ delay: 2 + index * 0.1, type: "spring" }}
              whileHover={{ scale: 1.05, y: -5 }}
            >
              <div className="text-4xl bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent mb-2">
                {stat.value}{stat.suffix}
              </div>
              <div className="text-gray-400 tracking-wider text-sm uppercase">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Background Effects */}
      <div className="absolute top-1/4 left-0 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl" />
    </section>
  )
}