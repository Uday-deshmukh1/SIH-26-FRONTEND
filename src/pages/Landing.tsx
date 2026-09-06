import { Link } from 'react-router-dom'
import { ArrowRight, Shield, Mountain, Droplets, AlertTriangle, BarChart3 } from 'lucide-react'
import { motion } from 'framer-motion'

const features = [
  {
    icon: Mountain,
    title: '3D Terrain Visualization',
    description: 'Interactive CesiumJS-powered 3D terrain rendering with real-time DEM data.',
    color: '#2563eb',
  },
  {
    icon: Droplets,
    title: 'Flood Simulation',
    description: 'D8 flow-direction algorithm for realistic water accumulation and pooling detection.',
    color: '#0891b2',
  },
  {
    icon: AlertTriangle,
    title: 'Risk Assessment',
    description: 'Multi-factor risk analysis combining slope, rainfall, and water depth data.',
    color: '#d97706',
  },
  {
    icon: BarChart3,
    title: 'Interactive Dashboard',
    description: 'Real-time charts, timeline controls, and risk legends for disaster response teams.',
    color: '#7c3aed',
  },
]

export default function Landing() {
  return (
    <div className="min-h-screen" style={{ backgroundColor: '#F5EEDD' }}>
      {/* Header */}
      <header style={{ backgroundColor: '#F5EEDD', borderBottom: '1px solid #ddd6c6' }}>
        <div className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg flex items-center justify-center" style={{ backgroundColor: '#2563eb' }}>
              <Shield className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold text-black">GeoFlow-Rescue</span>
          </div>
          <div className="flex items-center gap-3">
            <Link
              to="/about"
              className="text-sm font-medium px-4 py-2 rounded-lg transition-colors"
              style={{ color: '#555' }}
            >
              About
            </Link>
            <Link
              to="/dashboard"
              className="text-sm font-medium px-5 py-2.5 rounded-lg text-white transition-colors"
              style={{ backgroundColor: '#2563eb' }}
            >
              Open Dashboard
            </Link>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section style={{ backgroundColor: '#ebe4d4' }}>
        <div className="max-w-5xl mx-auto px-6 py-24 md:py-32">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-3xl mx-auto"
          >
            {/* Badge */}
            <div
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold mb-8"
              style={{ backgroundColor: '#dbeafe', color: '#1d4ed8', border: '1px solid #bfdbfe' }}
            >
              <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ backgroundColor: '#2563eb' }} />
              Smart India Hackathon 2026
            </div>

            {/* Title */}
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold mb-6 leading-tight text-black">
              Real-Time 3D{' '}
              <span style={{ color: '#2563eb' }}>Flood & Landslide</span>
              {' '}Predictive Platform
            </h1>

            {/* Subtitle */}
            <p className="text-lg md:text-xl mb-10 leading-relaxed max-w-2xl mx-auto" style={{ color: '#555' }}>
              Interactive web-based 3D digital twin platform for disaster response teams.
              Simulates surface runoff, water pooling, and landslide risk zones
              for hilly/mountainous terrains during extreme monsoon events.
            </p>

            {/* CTA Buttons */}
            <div className="flex items-center justify-center gap-4">
              <Link
                to="/dashboard"
                className="inline-flex items-center gap-2 px-8 py-3.5 rounded-lg text-white font-semibold text-sm transition-all shadow-lg hover:shadow-xl"
                style={{ backgroundColor: '#2563eb' }}
              >
                Launch Dashboard
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/about"
                className="inline-flex items-center gap-2 px-8 py-3.5 rounded-lg font-semibold text-sm transition-all"
                style={{ backgroundColor: '#ffffff', color: '#333', border: '1px solid #ddd6c6' }}
              >
                Learn More
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features */}
      <section style={{ backgroundColor: '#F5EEDD' }}>
        <div className="max-w-5xl mx-auto px-6 py-20">
          <div className="text-center mb-14">
            <h2 className="text-3xl font-bold text-black mb-3">Platform Capabilities</h2>
            <p className="text-base" style={{ color: '#666' }}>
              Built for rapid disaster response assessment
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {features.map((feature, i) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className="p-6 rounded-xl transition-all hover:shadow-lg"
                style={{ backgroundColor: '#ffffff', border: '1px solid #ddd6c6' }}
              >
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center mb-4"
                  style={{ backgroundColor: `${feature.color}15` }}
                >
                  <feature.icon className="w-6 h-6" style={{ color: feature.color }} />
                </div>
                <h3 className="text-lg font-bold text-black mb-2">{feature.title}</h3>
                <p className="text-sm leading-relaxed" style={{ color: '#666' }}>
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Tech Stack */}
      <section style={{ backgroundColor: '#ebe4d4' }}>
        <div className="max-w-5xl mx-auto px-6 py-16">
          <h2 className="text-2xl font-bold text-center mb-10 text-black">Built With</h2>
          <div className="flex flex-wrap justify-center gap-3 max-w-2xl mx-auto">
            {[
              { name: 'React', desc: 'UI Framework' },
              { name: 'TypeScript', desc: 'Type Safety' },
              { name: 'CesiumJS', desc: '3D Terrain' },
              { name: 'Tailwind CSS', desc: 'Styling' },
              { name: 'Zustand', desc: 'State Mgmt' },
              { name: 'FastAPI', desc: 'Backend' },
              { name: 'Recharts', desc: 'Charts' },
              { name: 'Vite', desc: 'Build Tool' },
            ].map((tech) => (
              <div
                key={tech.name}
                className="px-4 py-2.5 rounded-lg text-center"
                style={{ backgroundColor: '#F5EEDD', border: '1px solid #ddd6c6' }}
              >
                <p className="text-sm font-bold text-black">{tech.name}</p>
                <p className="text-xs" style={{ color: '#888' }}>{tech.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer style={{ backgroundColor: '#F5EEDD', borderTop: '1px solid #ddd6c6' }}>
        <div className="max-w-5xl mx-auto px-6 py-6 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Shield className="w-4 h-4" style={{ color: '#2563eb' }} />
            <span className="text-sm font-medium text-black">GeoFlow-Rescue</span>
          </div>
          <span className="text-xs" style={{ color: '#999' }}>SIH 2026 &middot; Prototype Platform</span>
        </div>
      </footer>
    </div>
  )
}
