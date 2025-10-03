import { motion, useInView } from 'framer-motion'
import { useRef, useState } from 'react'
import { Mail, Phone, MapPin, Send, CheckCircle } from 'lucide-react'
import { Button } from './ui/button'
import { Input } from './ui/input'
import { Textarea } from './ui/textarea'
import Image from 'next/image'
import { logoImage } from '../lib/images'

export function ContactSection() {
  const containerRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(containerRef, { once: true, margin: "-100px" })
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    interest: '',
    message: ''
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Mock form submission
    setTimeout(() => {
      setIsSubmitted(true)
      setFormData({ name: '', email: '', phone: '', interest: '', message: '' })
    }, 1000)
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const contactInfo = [
    {
      icon: Phone,
      title: 'Concierge Service',
      details: '+1 (855) BOMANI-1',
      subtitle: 'Available 24/7'
    },
    {
      icon: Mail,
      title: 'Exclusive Inquiries',
      details: 'concierge@bomani.com',
      subtitle: 'Response within 2 hours'
    },
    {
      icon: MapPin,
      title: 'Global Headquarters',
      details: 'Beverly Hills, California',
      subtitle: 'By appointment only'
    }
  ]

  return (
    <section id="contact" ref={containerRef} className="py-32 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-black via-gray-900/95 to-black" />
      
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
              RESERVE YOUR
            </span>
            <br />
            <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-red-400 bg-clip-text text-transparent">
              FUTURE
            </span>
          </motion.h2>
          
          <motion.p
            className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed"
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            Join an exclusive community of visionaries. Our concierge team is ready to 
            craft your personalized BOMANI experience.
          </motion.p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16">
          {/* Contact Information */}
          <motion.div
            className="space-y-8"
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            {/* Brand Statement */}
            <div className="p-8 rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10">
              <Image src={logoImage} alt="BOMANI" width={120} height={48} className="h-12 w-auto mb-6" />
              <p className="text-gray-300 leading-relaxed mb-6">
                BOMANI represents the pinnacle of automotive artistry. Each vehicle is meticulously 
                crafted for those who demand excellence without compromise.
              </p>
              <div className="flex space-x-4">
                {[
                  { label: 'Limited Production', value: '500 units annually' },
                  { label: 'Starting Price', value: 'From $2.8M' }
                ].map((item, index) => (
                  <div key={item.label} className="text-center">
                    <div className="text-2xl bg-gradient-to-r from-blue-400 to-red-400 bg-clip-text text-transparent">
                      {item.value.split(' ')[0]}
                    </div>
                    <div className="text-sm text-gray-400 tracking-wider">
                      {item.value.split(' ').slice(1).join(' ')} {item.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Contact Info Cards */}
            <div className="space-y-6">
              {contactInfo.map((info, index) => {
                const Icon = info.icon
                
                return (
                  <motion.div
                    key={info.title}
                    className="p-6 rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10 hover:border-white/20 transition-all duration-500 group"
                    initial={{ opacity: 0, y: 30 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6, delay: 0.8 + index * 0.1 }}
                    whileHover={{ x: 5, scale: 1.02 }}
                  >
                    <div className="flex items-start space-x-4">
                      <div className="w-12 h-12 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 p-3 group-hover:scale-110 transition-transform duration-300">
                        <Icon className="w-full h-full text-white" />
                      </div>
                      
                      <div>
                        <h3 className="text-lg tracking-wide text-white mb-1 group-hover:text-blue-300 transition-colors">
                          {info.title}
                        </h3>
                        <p className="text-blue-400 mb-1">
                          {info.details}
                        </p>
                        <p className="text-sm text-gray-500">
                          {info.subtitle}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                )
              })}
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            className="relative"
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 1 }}
          >
            <div className="p-8 rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10">
              {!isSubmitted ? (
                <>
                  <h3 className="text-2xl tracking-wide text-white mb-6">
                    Begin Your Journey
                  </h3>
                  
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm text-gray-300 mb-2">Full Name</label>
                        <Input
                          type="text"
                          name="name"
                          value={formData.name}
                          onChange={handleInputChange}
                          placeholder="Your name"
                          required
                          className="bg-white/10 border-white/20 text-white placeholder:text-gray-400 focus:border-blue-400"
                        />
                      </div>
                      
                      <div>
                        <label className="block text-sm text-gray-300 mb-2">Email</label>
                        <Input
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleInputChange}
                          placeholder="your@email.com"
                          required
                          className="bg-white/10 border-white/20 text-white placeholder:text-gray-400 focus:border-blue-400"
                        />
                      </div>
                    </div>
                    
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm text-gray-300 mb-2">Phone</label>
                        <Input
                          type="tel"
                          name="phone"
                          value={formData.phone}
                          onChange={handleInputChange}
                          placeholder="+1 (555) 000-0000"
                          className="bg-white/10 border-white/20 text-white placeholder:text-gray-400 focus:border-blue-400"
                        />
                      </div>
                      
                      <div>
                        <label className="block text-sm text-gray-300 mb-2">Interest</label>
                        <select
                          name="interest"
                          value={formData.interest}
                          onChange={handleInputChange}
                          className="w-full p-3 rounded-lg bg-white/10 border border-white/20 text-white focus:border-blue-400 focus:outline-none"
                        >
                          <option value="">Select interest</option>
                          <option value="purchase">Purchase Inquiry</option>
                          <option value="test-drive">Test Drive</option>
                          <option value="customization">Customization</option>
                          <option value="partnership">Partnership</option>
                        </select>
                      </div>
                    </div>
                    
                    <div>
                      <label className="block text-sm text-gray-300 mb-2">Message</label>
                      <Textarea
                        name="message"
                        value={formData.message}
                        onChange={handleInputChange}
                        placeholder="Tell us about your vision..."
                        rows={4}
                        className="bg-white/10 border-white/20 text-white placeholder:text-gray-400 focus:border-blue-400 resize-none"
                      />
                    </div>
                    
                    <motion.div
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <Button
                        type="submit"
                        className="w-full py-4 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white rounded-xl tracking-wide transition-all duration-300 hover:shadow-2xl hover:shadow-blue-500/25"
                      >
                        <Send className="w-5 h-5 mr-2" />
                        Send Inquiry
                      </Button>
                    </motion.div>
                  </form>
                </>
              ) : (
                <motion.div
                  className="text-center py-12"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5 }}
                >
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
                  >
                    <CheckCircle className="w-16 h-16 text-green-400 mx-auto mb-6" />
                  </motion.div>
                  
                  <h3 className="text-2xl tracking-wide text-white mb-4">
                    Thank You
                  </h3>
                  
                  <p className="text-gray-300 leading-relaxed mb-6">
                    Your inquiry has been received. Our concierge team will contact you 
                    within 2 hours to begin crafting your personalized BOMANI experience.
                  </p>
                  
                  <Button
                    onClick={() => setIsSubmitted(false)}
                    className="px-6 py-2 bg-white/10 hover:bg-white/20 text-white border border-white/20 rounded-xl"
                  >
                    Send Another Inquiry
                  </Button>
                </motion.div>
              )}
            </div>
          </motion.div>
        </div>

        {/* Footer */}
        <motion.div
          className="mt-20 pt-12 border-t border-white/10 text-center"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 1.8 }}
        >
          <Image src={logoImage} alt="BOMANI" width={80} height={32} className="h-8 w-auto mx-auto mb-4 opacity-50" />
          <p className="text-gray-500 text-sm tracking-wider">
            © 2024 BOMANI Automotive. Redefining Velocity.
          </p>
        </motion.div>
      </div>

      {/* Background effects */}
      <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 left-1/4 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl" />
    </section>
  )
}