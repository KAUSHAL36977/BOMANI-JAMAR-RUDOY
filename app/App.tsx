'use client'

import { useState, useEffect, Suspense, lazy } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { Enhanced3DHero } from '../components/Enhanced3DHero'
import { EnhancedNavigation } from '../components/EnhancedNavigation'
import { PerformanceSection } from '../components/PerformanceSection'
import { LoadingScreen } from '../components/LoadingScreen'

// Lazy load heavy components
const CarConfigurator3D = lazy(() => import('../components/CarConfigurator3D').then(module => ({ default: module.CarConfigurator3D })))
const BrandStoryTimeline = lazy(() => import('../components/BrandStoryTimeline').then(module => ({ default: module.BrandStoryTimeline })))
const DesignPhilosophy = lazy(() => import('../components/DesignPhilosophy').then(module => ({ default: module.DesignPhilosophy })))
const InteractiveGallery = lazy(() => import('../components/InteractiveGallery').then(module => ({ default: module.InteractiveGallery })))
const InnovationShowcase = lazy(() => import('../components/InnovationShowcase').then(module => ({ default: module.InnovationShowcase })))
const ExperienceCenter = lazy(() => import('../components/ExperienceCenter').then(module => ({ default: module.ExperienceCenter })))
const ContactSection = lazy(() => import('../components/ContactSection').then(module => ({ default: module.ContactSection })))

export function App() {
  const [loading, setLoading] = useState(true)
  const { scrollYProgress } = useScroll()
  const opacity = useTransform(scrollYProgress, [0, 0.1], [1, 0.8])

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false)
    }, 1500)
    return () => clearTimeout(timer)
  }, [])

  if (loading) {
    return <LoadingScreen />
  }

  return (
    <div className="min-h-screen bg-black text-white overflow-x-hidden">
      {/* Background particles effect */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-900/20 via-black to-red-900/20" />
        {Array.from({ length: 15 }, (_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-blue-400/20 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -50, 0],
              opacity: [0, 0.6, 0],
            }}
            transition={{
              duration: Math.random() * 2 + 3,
              repeat: Infinity,
              delay: Math.random() * 3,
            }}
          />
        ))}
      </div>

      <EnhancedNavigation />
      
      {/* Main content */}
      <motion.div style={{ opacity }}>
        <section id="hero">
          <Enhanced3DHero />
        </section>
        <section id="models">
          <PerformanceSection />
        </section>
        <Suspense fallback={<div className="h-screen flex items-center justify-center"><div className="animate-spin w-8 h-8 border-2 border-blue-400 border-t-transparent rounded-full"></div></div>}>
          <section id="configure">
            <CarConfigurator3D />
          </section>
        </Suspense>
        <Suspense fallback={<div className="h-32"></div>}>
          <section id="story">
            <BrandStoryTimeline />
          </section>
        </Suspense>
        <Suspense fallback={<div className="h-32"></div>}>
          <section id="design">
            <DesignPhilosophy />
          </section>
        </Suspense>
        <Suspense fallback={<div className="h-32"></div>}>
          <section id="gallery">
            <InteractiveGallery />
          </section>
        </Suspense>
        <Suspense fallback={<div className="h-32"></div>}>
          <section id="innovation">
            <InnovationShowcase />
          </section>
        </Suspense>
        <Suspense fallback={<div className="h-32"></div>}>
          <section id="experience">
            <ExperienceCenter />
          </section>
        </Suspense>
        <Suspense fallback={<div className="h-32"></div>}>
          <section id="contact">
            <ContactSection />
          </section>
        </Suspense>
      </motion.div>

      {/* Ambient lighting effect */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-red-500/10 rounded-full blur-3xl" />
      </div>
    </div>
  )
}
