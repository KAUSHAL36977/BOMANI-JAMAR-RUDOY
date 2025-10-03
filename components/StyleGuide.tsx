import { motion } from 'framer-motion'

export function StyleGuide() {
  return (
    <div className="p-8 bg-black text-white min-h-screen">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl mb-8 tracking-wider">BOMANI Design System</h1>
        
        {/* Color Palette */}
        <section className="mb-12">
          <h2 className="text-2xl mb-6 text-blue-400">Color Palette</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {/* Primary Colors */}
            <div className="space-y-4">
              <h3 className="text-lg">Primary</h3>
              <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-black border border-white/20 rounded-lg"></div>
                  <div>
                    <div className="text-sm">Pure Black</div>
                    <div className="text-xs text-gray-400">#000000</div>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-gray-900 rounded-lg"></div>
                  <div>
                    <div className="text-sm">Charcoal</div>
                    <div className="text-xs text-gray-400">#111827</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Accent Colors */}
            <div className="space-y-4">
              <h3 className="text-lg">Accents</h3>
              <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-blue-500 rounded-lg"></div>
                  <div>
                    <div className="text-sm">Electric Blue</div>
                    <div className="text-xs text-gray-400">#3B82F6</div>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-cyan-400 rounded-lg"></div>
                  <div>
                    <div className="text-sm">Quantum Cyan</div>
                    <div className="text-xs text-gray-400">#22D3EE</div>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-red-500 rounded-lg"></div>
                  <div>
                    <div className="text-sm">Crimson</div>
                    <div className="text-xs text-gray-400">#EF4444</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Neutrals */}
            <div className="space-y-4">
              <h3 className="text-lg">Neutrals</h3>
              <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-white rounded-lg"></div>
                  <div>
                    <div className="text-sm">Pure White</div>
                    <div className="text-xs text-gray-400">#FFFFFF</div>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-gray-300 rounded-lg"></div>
                  <div>
                    <div className="text-sm">Chrome Silver</div>
                    <div className="text-xs text-gray-400">#D1D5DB</div>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-gray-600 rounded-lg"></div>
                  <div>
                    <div className="text-sm">Matte Gray</div>
                    <div className="text-xs text-gray-400">#4B5563</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Gradients */}
            <div className="space-y-4">
              <h3 className="text-lg">Gradients</h3>
              <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-gradient-to-r from-blue-600 to-cyan-600 rounded-lg"></div>
                  <div>
                    <div className="text-sm">Primary Gradient</div>
                    <div className="text-xs text-gray-400">Blue to Cyan</div>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-gradient-to-r from-blue-400 via-purple-400 to-cyan-400 rounded-lg"></div>
                  <div>
                    <div className="text-sm">Aurora Gradient</div>
                    <div className="text-xs text-gray-400">Multi-color</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Typography */}
        <section className="mb-12">
          <h2 className="text-2xl mb-6 text-blue-400">Typography</h2>
          <div className="space-y-6">
            <div>
              <h3 className="text-lg mb-4">Primary Font: Inter</h3>
              <div className="space-y-4" style={{ fontFamily: "'Inter', system-ui, sans-serif" }}>
                <div>
                  <div className="text-8xl tracking-wider mb-2" style={{ fontWeight: 800 }}>BOMANI</div>
                  <div className="text-sm text-gray-400">Heading 1 - 96px, Weight 800, Letter Spacing 0.1em</div>
                </div>
                <div>
                  <div className="text-6xl tracking-wider mb-2" style={{ fontWeight: 700 }}>REDEFINING VELOCITY</div>
                  <div className="text-sm text-gray-400">Heading 2 - 60px, Weight 700, Letter Spacing 0.05em</div>
                </div>
                <div>
                  <div className="text-3xl tracking-wide mb-2" style={{ fontWeight: 600 }}>Premium Performance</div>
                  <div className="text-sm text-gray-400">Heading 3 - 30px, Weight 600, Letter Spacing 0.025em</div>
                </div>
                <div>
                  <div className="text-xl mb-2" style={{ fontWeight: 500 }}>Luxury redefined through innovation</div>
                  <div className="text-sm text-gray-400">Heading 4 - 20px, Weight 500</div>
                </div>
                <div>
                  <div className="text-lg mb-2" style={{ fontWeight: 400 }}>Experience the future of automotive excellence with BOMANI&apos;s revolutionary approach to performance, luxury, and innovation.</div>
                  <div className="text-sm text-gray-400">Body Text - 18px, Weight 400, Line Height 1.7</div>
                </div>
                <div>
                  <div className="text-sm tracking-widest mb-2" style={{ fontWeight: 500 }}>SPECIFICATIONS</div>
                  <div className="text-sm text-gray-400">Caption - 14px, Weight 500, Letter Spacing 0.1em</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Glassmorphism Elements */}
        <section className="mb-12">
          <h2 className="text-2xl mb-6 text-blue-400">Glassmorphism Components</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="p-6 rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10">
              <h3 className="text-lg mb-3">Light Glass</h3>
              <p className="text-gray-300 text-sm">
                Background: rgba(255,255,255,0.05)<br/>
                Backdrop Filter: blur(20px)<br/>
                Border: 1px solid rgba(255,255,255,0.1)
              </p>
            </div>
            <div className="p-6 rounded-2xl bg-white/10 backdrop-blur-xl border border-white/20">
              <h3 className="text-lg mb-3">Medium Glass</h3>
              <p className="text-gray-300 text-sm">
                Background: rgba(255,255,255,0.1)<br/>
                Backdrop Filter: blur(20px)<br/>
                Border: 1px solid rgba(255,255,255,0.2)
              </p>
            </div>
            <div className="p-6 rounded-2xl bg-blue-500/20 backdrop-blur-xl border border-blue-400/30">
              <h3 className="text-lg mb-3">Accent Glass</h3>
              <p className="text-gray-300 text-sm">
                Background: rgba(59,130,246,0.2)<br/>
                Backdrop Filter: blur(20px)<br/>
                Border: 1px solid rgba(59,130,246,0.3)
              </p>
            </div>
          </div>
        </section>

        {/* Animation Principles */}
        <section className="mb-12">
          <h2 className="text-2xl mb-6 text-blue-400">Animation Principles</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-lg mb-4">Motion Guidelines</h3>
              <ul className="space-y-2 text-gray-300">
                <li>• <strong>Duration:</strong> 0.3s for micro-interactions, 0.8s for section reveals</li>
                <li>• <strong>Easing:</strong> Ease-out for entrances, ease-in for exits</li>
                <li>• <strong>Spring Physics:</strong> stiffness: 300, damping: 30</li>
                <li>• <strong>Parallax:</strong> Subtle movement, 0.5-2x scroll speed</li>
                <li>• <strong>Hover States:</strong> Scale 1.05, Y-offset -2px</li>
              </ul>
            </div>
            <div>
              <h3 className="text-lg mb-4">Demo Animations</h3>
              <div className="space-y-4">
                <motion.div
                  className="p-4 bg-white/10 rounded-lg cursor-pointer"
                  whileHover={{ scale: 1.05, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Hover & Tap Animation
                </motion.div>
                <motion.div
                  className="p-4 bg-blue-500/20 rounded-lg"
                  animate={{ 
                    background: [
                      'rgba(59,130,246,0.2)',
                      'rgba(34,211,238,0.2)',
                      'rgba(59,130,246,0.2)'
                    ]
                  }}
                  transition={{ duration: 3, repeat: Infinity }}
                >
                  Color Pulse Animation
                </motion.div>
              </div>
            </div>
          </div>
        </section>

        {/* Component Spacing */}
        <section className="mb-12">
          <h2 className="text-2xl mb-6 text-blue-400">Spacing System</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-lg mb-4">Base Scale (4px)</h3>
              <div className="space-y-2">
                <div className="flex items-center space-x-4">
                  <div className="w-2 h-2 bg-white rounded"></div>
                  <span>2 - 8px</span>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="w-3 h-3 bg-white rounded"></div>
                  <span>3 - 12px</span>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="w-4 h-4 bg-white rounded"></div>
                  <span>4 - 16px</span>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="w-6 h-6 bg-white rounded"></div>
                  <span>6 - 24px</span>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="w-8 h-8 bg-white rounded"></div>
                  <span>8 - 32px</span>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-white rounded"></div>
                  <span>12 - 48px</span>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="w-16 h-16 bg-white rounded"></div>
                  <span>16 - 64px</span>
                </div>
              </div>
            </div>
            <div>
              <h3 className="text-lg mb-4">Component Spacing</h3>
              <ul className="space-y-2 text-gray-300">
                <li>• <strong>Section Padding:</strong> py-32 (128px)</li>
                <li>• <strong>Container Max Width:</strong> 7xl (80rem/1280px)</li>
                <li>• <strong>Container Padding:</strong> px-6 lg:px-8</li>
                <li>• <strong>Grid Gaps:</strong> gap-8 (32px) for cards</li>
                <li>• <strong>Button Padding:</strong> px-8 py-4 (32px/16px)</li>
                <li>• <strong>Card Padding:</strong> p-6 lg:p-8</li>
                <li>• <strong>Border Radius:</strong> rounded-2xl (16px) for cards</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Button Styles */}
        <section className="mb-12">
          <h2 className="text-2xl mb-6 text-blue-400">Button Components</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-4">
              <h3 className="text-lg">Primary Buttons</h3>
              <motion.button
                className="px-8 py-4 bg-gradient-to-r from-blue-600 to-cyan-600 text-white rounded-full tracking-wider"
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
              >
                Primary Action
              </motion.button>
              <motion.button
                className="px-8 py-4 border border-white/30 text-white rounded-full tracking-wider hover:bg-white/10 transition-all duration-300"
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
              >
                Secondary Action
              </motion.button>
            </div>
            <div className="space-y-4">
              <h3 className="text-lg">Interactive States</h3>
              <div className="space-y-2 text-sm text-gray-300">
                <div>• <strong>Hover:</strong> scale(1.05), translateY(-2px)</div>
                <div>• <strong>Active:</strong> scale(0.95)</div>
                <div>• <strong>Focus:</strong> outline ring with brand color</div>
                <div>• <strong>Disabled:</strong> opacity-50, cursor-not-allowed</div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}