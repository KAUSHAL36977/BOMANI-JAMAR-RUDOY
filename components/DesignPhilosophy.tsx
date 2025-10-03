import { motion, useInView, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import Image from 'next/image'
import { carSideImage } from '../lib/images'

export function DesignPhilosophy() {
  const containerRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(containerRef, { once: true, margin: "-100px" })
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  })
  
  const x = useTransform(scrollYProgress, [0, 1], ["-20%", "20%"])
  const rotate = useTransform(scrollYProgress, [0, 1], [-5, 5])

  const designPrinciples = [
    {
      title: "Aerodynamic Precision",
      description: "Every curve, every line is sculpted by wind tunnel perfection. Form follows function in the most beautiful way.",
      details: "0.28 Cd coefficient through computational fluid dynamics"
    },
    {
      title: "Minimalist Luxury",
      description: "Stripped of excess, elevated by essence. Pure geometric forms that speak the language of speed.",
      details: "Carbon fiber monocoque with titanium reinforcement"
    },
    {
      title: "Emotional Resonance",
      description: "Beyond transportation, beyond machine. An extension of human ambition and automotive artistry.",
      details: "Handcrafted details in every surface and material"
    }
  ]

  return (
    <section id="design" ref={containerRef} className="py-32 relative overflow-hidden">
      {/* Dark gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-black to-gray-900" />
      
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
              DESIGN
            </span>
            <br />
            <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-red-400 bg-clip-text text-transparent">
              PHILOSOPHY
            </span>
          </motion.h2>
        </motion.div>

        {/* Main Content Grid */}
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <motion.div
            className="space-y-12"
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <div className="space-y-8">
              {designPrinciples.map((principle, index) => (
                <motion.div
                  key={principle.title}
                  className="relative p-6 rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10 hover:border-white/20 transition-all duration-500 group"
                  initial={{ opacity: 0, y: 30 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.8, delay: 0.6 + index * 0.2 }}
                  whileHover={{ x: 10, scale: 1.02 }}
                >
                  {/* Accent line */}
                  <motion.div
                    className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-blue-400 to-red-400 rounded-l-2xl"
                    initial={{ height: 0 }}
                    animate={isInView ? { height: "100%" } : {}}
                    transition={{ delay: 0.8 + index * 0.2, duration: 0.6 }}
                  />
                  
                  <h3 className="text-2xl tracking-wide mb-4 text-white group-hover:text-blue-300 transition-colors">
                    {principle.title}
                  </h3>
                  
                  <p className="text-gray-300 leading-relaxed mb-3">
                    {principle.description}
                  </p>
                  
                  <p className="text-sm text-blue-400 tracking-wider">
                    {principle.details}
                  </p>
                </motion.div>
              ))}
            </div>

            {/* Quote */}
            <motion.blockquote
              className="border-l-4 border-gradient-to-b from-blue-400 to-red-400 pl-6 italic text-xl text-gray-300"
              initial={{ opacity: 0, x: -30 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: 1.4 }}
            >
              &ldquo;We don&apos;t build cars. We craft dreams that happen to have wheels.&rdquo;
              <footer className="text-sm text-gray-500 mt-3 not-italic tracking-wider">
                — Chief Design Officer, BOMANI
              </footer>
            </motion.blockquote>
          </motion.div>

          {/* Right Content - Car Image */}
          <motion.div
            className="relative"
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.8 }}
          >
            {/* Main car image with parallax */}
            <motion.div
              className="relative z-10"
              style={{ x, rotate }}
            >
              <motion.img
                src={carSideImage}
                alt="BOMANI Design"
                className="w-full h-auto rounded-2xl shadow-2xl"
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.6 }}
              />
              
              {/* Overlay gradient */}
              <div className="absolute inset-0 bg-gradient-to-tr from-black/30 via-transparent to-blue-500/20 rounded-2xl" />
            </motion.div>

            {/* Floating design elements */}
            <motion.div
              className="absolute -top-8 -right-8 w-32 h-32 rounded-full bg-gradient-to-br from-blue-500/20 to-purple-500/20 backdrop-blur-xl border border-white/10"
              initial={{ scale: 0, rotate: -180 }}
              animate={isInView ? { scale: 1, rotate: 0 } : {}}
              transition={{ delay: 1.2, duration: 0.8 }}
            />
            
            <motion.div
              className="absolute -bottom-8 -left-8 w-24 h-24 rounded-full bg-gradient-to-br from-red-500/20 to-orange-500/20 backdrop-blur-xl border border-white/10"
              initial={{ scale: 0, rotate: 180 }}
              animate={isInView ? { scale: 1, rotate: 0 } : {}}
              transition={{ delay: 1.4, duration: 0.8 }}
            />

            {/* Design specifications overlay */}
            <motion.div
              className="absolute bottom-8 left-8 p-4 rounded-xl bg-black/80 backdrop-blur-xl border border-white/20"
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 1.6, duration: 0.8 }}
            >
              <div className="text-white">
                <div className="text-2xl bg-gradient-to-r from-blue-400 to-red-400 bg-clip-text text-transparent">
                  4.2m
                </div>
                <div className="text-sm text-gray-400 tracking-wider">LENGTH</div>
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* Bottom accent */}
        <motion.div
          className="mt-20 text-center"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 1.8 }}
        >
          <div className="w-24 h-1 bg-gradient-to-r from-blue-400 to-red-400 mx-auto rounded-full" />
        </motion.div>
      </div>

      {/* Background ambient effects */}
      <div className="absolute top-1/2 left-1/4 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl" />
    </section>
  )
}