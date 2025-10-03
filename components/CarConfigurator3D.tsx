import { motion, useInView, AnimatePresence } from 'framer-motion'
import { useRef, useState } from 'react'
import { ChevronLeft, ChevronRight, Palette, Settings, Zap, Star } from 'lucide-react'
import Image from 'next/image'
import { carFrontImage, carSideImage, carProfileImage } from '../lib/images'

const configuratorSteps = [
  {
    id: 'exterior',
    icon: Palette,
    title: 'Exterior Finish',
    subtitle: 'Choose Your Signature Look',
    options: [
      { name: 'Midnight Carbon', color: '#0a0a0a', price: 'Included', image: carFrontImage },
      { name: 'Quantum Blue', color: '#1e3a8a', price: '+$15,000', image: carSideImage },
      { name: 'Arctic Silver', color: '#64748b', price: '+$8,000', image: carProfileImage },
      { name: 'Crimson Elite', color: '#991b1b', price: '+$12,000', image: carFrontImage }
    ]
  },
  {
    id: 'wheels',
    icon: Settings,
    title: 'Performance Wheels',
    subtitle: 'Engineered for Perfection',
    options: [
      { name: 'Aero Carbon 20"', description: 'Lightweight carbon fiber', price: 'Included' },
      { name: 'Forged Titanium 21"', description: 'Ultimate performance', price: '+$25,000' },
      { name: 'Track Pro 22"', description: 'Racing-inspired design', price: '+$18,000' },
      { name: 'Luxury Chrome 20"', description: 'Premium street finish', price: '+$8,000' }
    ]
  },
  {
    id: 'interior',
    icon: Star,
    title: 'Interior Luxury',
    subtitle: 'Crafted to Perfection',
    options: [
      { name: 'Alcantara Sport', description: 'Premium synthetic suede', price: 'Included' },
      { name: 'Italian Leather', description: 'Hand-stitched luxury', price: '+$35,000' },
      { name: 'Carbon Fiber', description: 'Ultra-modern aesthetic', price: '+$28,000' },
      { name: 'Bespoke Custom', description: 'Personalized materials', price: 'Contact Us' }
    ]
  },
  {
    id: 'performance',
    icon: Zap,
    title: 'Performance Package',
    subtitle: 'Unleash Maximum Potential',
    options: [
      { name: 'Standard Power', description: '1000 HP / 900 lb-ft', price: 'Included' },
      { name: 'Track Package', description: '1200 HP / 1100 lb-ft', price: '+$75,000' },
      { name: 'Elite Performance', description: '1400 HP / 1250 lb-ft', price: '+$125,000' },
      { name: 'Hypercar Spec', description: '1600 HP / 1400 lb-ft', price: '+$200,000' }
    ]
  }
]

export function CarConfigurator3D() {
  const containerRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(containerRef, { once: true, margin: "-100px" })
  const [activeStep, setActiveStep] = useState(0)
  const [selections, setSelections] = useState<Record<string, number>>({
    exterior: 0,
    wheels: 0,
    interior: 0,
    performance: 0
  })
  const [isRotating, setIsRotating] = useState(false)

  const currentStep = configuratorSteps[activeStep]
  const currentSelection = selections[currentStep.id] || 0

  const handleSelection = (optionIndex: number) => {
    setSelections(prev => ({
      ...prev,
      [currentStep.id]: optionIndex
    }))
    setIsRotating(true)
    setTimeout(() => setIsRotating(false), 800)
  }

  const nextStep = () => {
    if (activeStep < configuratorSteps.length - 1) {
      setActiveStep(activeStep + 1)
    }
  }

  const prevStep = () => {
    if (activeStep > 0) {
      setActiveStep(activeStep - 1)
    }
  }

  const calculateTotal = () => {
    let total = 2800000 // Base price
    configuratorSteps.forEach((step, stepIndex) => {
      const selectedOption = step.options[selections[step.id] || 0]
      if (selectedOption.price.includes('+$')) {
        total += parseInt(selectedOption.price.replace('+$', '').replace(',', ''))
      }
    })
    return total
  }

  return (
    <section ref={containerRef} className="py-32 relative overflow-hidden bg-gradient-to-b from-black via-gray-900/95 to-black">
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          className="text-center mb-16"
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
              BUILD YOUR
            </span>
            <br />
            <span className="bg-gradient-to-r from-blue-400 via-cyan-400 to-purple-400 bg-clip-text text-transparent">
              MASTERPIECE
            </span>
          </motion.h2>
          
          <motion.p
            className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed"
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            Every BOMANI is a unique expression of automotive artistry. 
            Craft your vision with our advanced 3D configurator.
          </motion.p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* 3D Car Viewer */}
          <motion.div
            className="relative"
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            <div className="sticky top-8">
              {/* Main Car Display */}
              <motion.div
                className="relative aspect-video rounded-3xl overflow-hidden bg-gradient-to-br from-gray-900/50 to-black/80 backdrop-blur-xl border border-white/10"
                animate={isRotating ? { rotateY: [0, 360] } : {}}
                transition={{ duration: 0.8, ease: "easeInOut" }}
                style={{ perspective: "1000px" }}
              >
                <AnimatePresence mode="wait">
                  <motion.div
                    key={`${currentStep.id}-${currentSelection}`}
                    initial={{ opacity: 0, scale: 1.1 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.6 }}
                    className="absolute inset-0"
                  >
                    <Image
                      src={(currentStep.options[currentSelection] as any)?.image || carFrontImage}
                      alt="BOMANI Configurator"
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    />
                    
                    {/* Dynamic Color Overlay */}
                    {currentStep.id === 'exterior' && (
                      <motion.div
                        className="absolute inset-0 mix-blend-multiply"
                        style={{ backgroundColor: (currentStep.options[currentSelection] as any)?.color }}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 0.3 }}
                        transition={{ duration: 0.5 }}
                      />
                    )}
                    
                    {/* Premium Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20" />
                    
                    {/* Holographic Grid Effect */}
                    <motion.div
                      className="absolute inset-0 opacity-20"
                      style={{
                        backgroundImage: `
                          linear-gradient(rgba(59, 130, 246, 0.3) 1px, transparent 1px),
                          linear-gradient(90deg, rgba(59, 130, 246, 0.3) 1px, transparent 1px)
                        `,
                        backgroundSize: '30px 30px'
                      }}
                      animate={{ 
                        backgroundPosition: ['0px 0px', '30px 30px'],
                      }}
                      transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                    />
                  </motion.div>
                </AnimatePresence>

                {/* Configuration Info Overlay */}
                <div className="absolute bottom-6 left-6 right-6">
                  <div className="flex justify-between items-end">
                    <div className="text-white">
                      <div className="text-2xl tracking-wider mb-1">
                        {currentStep.options[currentSelection]?.name || 'Standard'}
                      </div>
                      <div className="text-sm text-blue-400 tracking-widest">
                        {currentStep.title.toUpperCase()}
                      </div>
                    </div>
                    
                    <div className="text-right text-white">
                      <div className="text-xl">
                        {currentStep.options[currentSelection]?.price || 'Included'}
                      </div>
                      <div className="text-sm text-gray-400">Pricing</div>
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Configuration Summary */}
              <motion.div
                className="mt-6 p-6 rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10"
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: 1 }}
              >
                <div className="flex justify-between items-center mb-4">
                  <h3 className="text-xl tracking-wide text-white">Your Configuration</h3>
                  <div className="text-right">
                    <div className="text-2xl bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                      ${calculateTotal().toLocaleString()}
                    </div>
                    <div className="text-sm text-gray-400">Total MSRP</div>
                  </div>
                </div>
                
                <div className="space-y-2">
                  {configuratorSteps.map((step, index) => {
                    const selectedOption = step.options[selections[step.id] || 0]
                    return (
                      <div key={step.id} className="flex justify-between text-sm">
                        <span className="text-gray-300">{step.title}</span>
                        <span className="text-white">{selectedOption.name}</span>
                      </div>
                    )
                  })}
                </div>
              </motion.div>
            </div>
          </motion.div>

          {/* Configuration Panel */}
          <motion.div
            className="space-y-8"
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.8 }}
          >
            {/* Step Navigation */}
            <div className="flex items-center justify-between mb-8">
              <motion.button
                className="p-3 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 hover:bg-white/20 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                onClick={prevStep}
                disabled={activeStep === 0}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <ChevronLeft className="w-6 h-6 text-white" />
              </motion.button>

              <div className="flex space-x-3">
                {configuratorSteps.map((step, index) => (
                  <motion.button
                    key={step.id}
                    className={`w-12 h-12 rounded-full border-2 transition-all duration-300 flex items-center justify-center ${
                      activeStep === index
                        ? 'bg-blue-500 border-blue-400 scale-110'
                        : 'bg-white/10 border-white/30 hover:border-white/50'
                    }`}
                    onClick={() => setActiveStep(index)}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    <step.icon className={`w-6 h-6 ${
                      activeStep === index ? 'text-white' : 'text-gray-400'
                    }`} />
                  </motion.button>
                ))}
              </div>

              <motion.button
                className="p-3 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 hover:bg-white/20 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                onClick={nextStep}
                disabled={activeStep === configuratorSteps.length - 1}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <ChevronRight className="w-6 h-6 text-white" />
              </motion.button>
            </div>

            {/* Current Step */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activeStep}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.5 }}
              >
                <div className="mb-8">
                  <h3 className="text-3xl tracking-wide text-white mb-2">
                    {currentStep.title}
                  </h3>
                  <p className="text-gray-400 tracking-wider">
                    {currentStep.subtitle}
                  </p>
                </div>

                {/* Options Grid */}
                <div className="space-y-4">
                  {currentStep.options.map((option, index) => (
                    <motion.button
                      key={option.name}
                      className={`w-full p-6 rounded-2xl border text-left transition-all duration-300 ${
                        currentSelection === index
                          ? 'bg-blue-500/20 border-blue-400 scale-105'
                          : 'bg-white/5 border-white/10 hover:border-white/30 hover:bg-white/10'
                      }`}
                      onClick={() => handleSelection(index)}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <div className="flex justify-between items-start">
                        <div className="flex-1">
                          <div className="flex items-center space-x-3 mb-2">
                            {(option as any).color && (
                              <div 
                                className="w-6 h-6 rounded-full border-2 border-white/30"
                                style={{ backgroundColor: (option as any).color }}
                              />
                            )}
                            <h4 className="text-xl tracking-wide text-white">
                              {option.name}
                            </h4>
                          </div>
                          {(option as any).description && (
                            <p className="text-gray-400 mb-2">
                              {(option as any).description}
                            </p>
                          )}
                        </div>
                        
                        <div className="text-right">
                          <div className="text-lg text-blue-400">
                            {option.price}
                          </div>
                        </div>
                      </div>
                    </motion.button>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Final CTA */}
            <motion.div
              className="mt-12 space-y-4"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 1.4 }}
            >
              <motion.button
                className="w-full py-4 bg-gradient-to-r from-blue-600 to-cyan-600 text-white rounded-2xl tracking-wider hover:shadow-2xl hover:shadow-blue-500/25 transition-all duration-300"
                whileHover={{ scale: 1.02, y: -2 }}
                whileTap={{ scale: 0.98 }}
              >
                <span className="text-lg">RESERVE YOUR BOMANI</span>
              </motion.button>
              
              <motion.button
                className="w-full py-4 border border-white/30 text-white rounded-2xl tracking-wider hover:bg-white/10 hover:border-white/50 transition-all duration-300"
                whileHover={{ scale: 1.02, y: -2 }}
                whileTap={{ scale: 0.98 }}
              >
                <span className="text-lg">SCHEDULE CONSULTATION</span>
              </motion.button>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Background Effects */}
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 left-0 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl" />
    </section>
  )
}