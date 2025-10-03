import { motion, useInView, AnimatePresence } from 'framer-motion'
import { useRef, useState } from 'react'
import { X, ZoomIn, ChevronLeft, ChevronRight, Eye } from 'lucide-react'
import Image from 'next/image'
import { bomaniImages } from '../lib/images'

const galleryCategories = [
  {
    id: 'exterior',
    title: 'Exterior Design',
    description: 'Sculptural beauty meets aerodynamic perfection',
    images: [
      { 
        src: bomaniImages[0], 
        title: 'Aggressive Front Stance', 
        description: 'Butterfly doors open to reveal the future of automotive design',
        specs: 'Carbon fiber body with titanium accents'
      },
      { 
        src: bomaniImages[1], 
        title: 'Dynamic Profile', 
        description: 'Every line crafted for both beauty and performance',
        specs: '4.2m length, 1.9m width, 1.1m height'
      },
      { 
        src: bomaniImages[2], 
        title: 'Sculptural Elegance', 
        description: 'The perfect marriage of form and function',
        specs: '0.28 drag coefficient for ultimate efficiency'
      }
    ]
  },
  {
    id: 'interior',
    title: 'Luxury Interior',
    description: 'Handcrafted perfection in every detail',
    images: [
      { 
        src: bomaniImages[3], 
        title: 'Command Center', 
        description: 'Driver-focused cockpit with premium materials',
        specs: 'Alcantara and carbon fiber dashboard'
      },
      { 
        src: bomaniImages[4], 
        title: 'Artisan Craftsmanship', 
        description: 'Hand-stitched leather and precious metals',
        specs: 'Bespoke interior customization available'
      }
    ]
  },
  {
    id: 'technology',
    title: 'Advanced Technology',
    description: 'Innovation that powers the future',
    images: [
      { 
        src: bomaniImages[5], 
        title: 'Quantum Engine', 
        description: 'Hybrid powertrain delivering 1200HP',
        specs: 'Twin-turbo V8 with electric motors'
      },
      { 
        src: bomaniImages[6], 
        title: 'Neural Interface', 
        description: 'AI-powered driving assistance',
        specs: 'Level 4 autonomous capabilities'
      }
    ]
  }
]

export function InteractiveGallery() {
  const containerRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(containerRef, { once: true, margin: "-100px" })
  const [activeCategory, setActiveCategory] = useState(0)
  const [selectedImage, setSelectedImage] = useState<number | null>(null)
  const [lightboxIndex, setLightboxIndex] = useState(0)

  const currentCategory = galleryCategories[activeCategory]
  const allImages = galleryCategories.flatMap(cat => cat.images)

  const openLightbox = (categoryIndex: number, imageIndex: number) => {
    const globalIndex = galleryCategories
      .slice(0, categoryIndex)
      .reduce((acc, cat) => acc + cat.images.length, 0) + imageIndex
    setLightboxIndex(globalIndex)
    setSelectedImage(globalIndex)
  }

  const closeLightbox = () => {
    setSelectedImage(null)
  }

  const nextImage = () => {
    setLightboxIndex((prev) => (prev + 1) % allImages.length)
  }

  const prevImage = () => {
    setLightboxIndex((prev) => (prev - 1 + allImages.length) % allImages.length)
  }

  return (
    <section ref={containerRef} className="py-32 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-black via-gray-900/95 to-black" />
      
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
              VISUAL
            </span>
            <br />
            <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent">
              EXCELLENCE
            </span>
          </motion.h2>
          
          <motion.p
            className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed"
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            Explore every detail of BOMANI&apos;s revolutionary design through our 
            interactive gallery of engineering artistry.
          </motion.p>
        </motion.div>

        {/* Category Navigation */}
        <motion.div
          className="flex justify-center mb-12"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          <div className="flex space-x-2 p-2 rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10">
            {galleryCategories.map((category, index) => (
              <motion.button
                key={category.id}
                className={`px-6 py-3 rounded-xl transition-all duration-300 ${
                  activeCategory === index
                    ? 'bg-blue-500 text-white shadow-lg shadow-blue-500/25'
                    : 'text-gray-400 hover:text-white hover:bg-white/10'
                }`}
                onClick={() => setActiveCategory(index)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <span className="tracking-wider">{category.title}</span>
              </motion.button>
            ))}
          </div>
        </motion.div>

        {/* Category Description */}
        <motion.div
          className="text-center mb-12"
          key={activeCategory}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h3 className="text-2xl tracking-wide text-white mb-3">
            {currentCategory.title}
          </h3>
          <p className="text-gray-400 tracking-wider">
            {currentCategory.description}
          </p>
        </motion.div>

        {/* Image Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -30 }}
            transition={{ duration: 0.6 }}
          >
            {currentCategory.images.map((image, index) => (
              <motion.div
                key={index}
                className="group relative aspect-video rounded-2xl overflow-hidden bg-gradient-to-br from-gray-900 to-black border border-white/10 cursor-pointer"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ scale: 1.02, y: -5 }}
                onClick={() => openLightbox(activeCategory, index)}
              >
                {/* Image */}
                <Image
                  src={image.src}
                  alt={image.title}
                  width={400}
                  height={300}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                
                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                
                {/* Content */}
                <div className="absolute inset-0 flex flex-col justify-end p-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <h4 className="text-xl tracking-wide text-white mb-2">
                    {image.title}
                  </h4>
                  <p className="text-gray-300 text-sm leading-relaxed mb-2">
                    {image.description}
                  </p>
                  <p className="text-blue-400 text-xs tracking-wider">
                    {image.specs}
                  </p>
                </div>
                
                {/* Zoom Icon */}
                <motion.div
                  className="absolute top-4 right-4 w-10 h-10 rounded-full bg-black/50 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  whileHover={{ scale: 1.1, backgroundColor: 'rgba(0,0,0,0.8)' }}
                >
                  <ZoomIn className="w-5 h-5 text-white" />
                </motion.div>
                
                {/* Holographic effect */}
                <motion.div
                  className="absolute inset-0 bg-gradient-to-tr from-blue-500/10 via-transparent to-cyan-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  animate={{
                    background: [
                      'linear-gradient(45deg, rgba(59,130,246,0.1), transparent, rgba(6,182,212,0.1))',
                      'linear-gradient(45deg, rgba(6,182,212,0.1), transparent, rgba(59,130,246,0.1))',
                    ]
                  }}
                  transition={{ duration: 2, repeat: Infinity }}
                />
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>

        {/* View All Button */}
        <motion.div
          className="text-center mt-12"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 1 }}
        >
          <motion.button
            className="px-8 py-4 bg-gradient-to-r from-blue-600 to-cyan-600 text-white rounded-full tracking-wider hover:shadow-2xl hover:shadow-blue-500/25 transition-all duration-300"
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
          >
            <Eye className="w-5 h-5 inline mr-2" />
            VIEW COMPLETE GALLERY
          </motion.button>
        </motion.div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedImage !== null && (
          <motion.div
            className="fixed inset-0 bg-black/95 backdrop-blur-xl z-50 flex items-center justify-center p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeLightbox}
          >
            {/* Close Button */}
            <motion.button
              className="absolute top-6 right-6 w-12 h-12 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center text-white hover:bg-white/20 transition-colors z-60"
              onClick={(e) => {
                e.stopPropagation()
                closeLightbox()
              }}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <X className="w-6 h-6" />
            </motion.button>

            {/* Navigation Buttons */}
            <motion.button
              className="absolute left-6 top-1/2 transform -translate-y-1/2 w-12 h-12 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center text-white hover:bg-white/20 transition-colors z-60"
              onClick={(e) => {
                e.stopPropagation()
                prevImage()
              }}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <ChevronLeft className="w-6 h-6" />
            </motion.button>

            <motion.button
              className="absolute right-6 top-1/2 transform -translate-y-1/2 w-12 h-12 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center text-white hover:bg-white/20 transition-colors z-60"
              onClick={(e) => {
                e.stopPropagation()
                nextImage()
              }}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <ChevronRight className="w-6 h-6" />
            </motion.button>

            {/* Main Image */}
            <motion.div
              className="relative max-w-6xl max-h-full"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ duration: 0.3 }}
              onClick={(e) => e.stopPropagation()}
            >
              <Image
                src={allImages[lightboxIndex]?.src}
                alt={allImages[lightboxIndex]?.title}
                width={800}
                height={600}
                className="max-w-full max-h-[80vh] object-contain rounded-2xl"
              />
              
              {/* Image Info */}
              <motion.div
                className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/80 to-transparent rounded-b-2xl"
                initial={{ y: 50, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.2 }}
              >
                <h3 className="text-2xl tracking-wide text-white mb-2">
                  {allImages[lightboxIndex]?.title}
                </h3>
                <p className="text-gray-300 leading-relaxed mb-2">
                  {allImages[lightboxIndex]?.description}
                </p>
                <p className="text-blue-400 tracking-wider">
                  {allImages[lightboxIndex]?.specs}
                </p>
              </motion.div>
            </motion.div>

            {/* Image Counter */}
            <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm text-white">
              {lightboxIndex + 1} / {allImages.length}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Background Effects */}
      <div className="absolute top-1/3 left-0 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl" />
      <div className="absolute bottom-1/3 right-0 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl" />
    </section>
  )
}