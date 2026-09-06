import { Link } from 'react-router-dom'
import { Shield, ArrowLeft, BookOpen, GitBranch, AlertCircle, Database } from 'lucide-react'

const sections = [
  {
    icon: GitBranch,
    title: 'D8 Flow Direction',
    content: 'Each cell in the DEM grid assigns flow to its steepest downslope neighbor among 8 directions. This determines the path water takes across the terrain, enabling realistic runoff simulation.',
    color: '#2563eb',
  },
  {
    icon: Database,
    title: 'DEM Processing',
    content: 'Digital Elevation Models (SRTM 30m / Cartosat) are parsed into height matrices. Depression filling removes sinks using priority-flood algorithm to ensure continuous water flow.',
    color: '#0891b2',
  },
  {
    icon: BookOpen,
    title: 'Runoff Model',
    content: 'Runoff Volume = Rainfall Intensity x Catchment Area x Runoff Coefficient. The coefficient is derived from soil permeability, land use, and slope data.',
    color: '#7c3aed',
  },
  {
    icon: AlertCircle,
    title: 'Risk Classification',
    content: 'Flood risk: 0-0.24 Low, 0.25-0.49 Moderate, 0.50-0.74 High, 0.75-1.0 Critical. Landslide susceptibility uses slope (50%), rainfall (30%), water depth (20%) weighting.',
    color: '#d97706',
  },
]

export default function About() {
  return (
    <div className="min-h-screen" style={{ backgroundColor: '#F5EEDD' }}>
      {/* Header */}
      <header style={{ backgroundColor: '#F5EEDD', borderBottom: '1px solid #ddd6c6' }}>
        <div className="max-w-4xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ backgroundColor: '#2563eb' }}>
              <Shield className="w-4 h-4 text-white" />
            </div>
            <span className="text-lg font-bold text-black">GeoFlow-Rescue</span>
          </div>
          <Link
            to="/dashboard"
            className="inline-flex items-center gap-2 text-sm font-medium px-4 py-2 rounded-lg transition-colors"
            style={{ color: '#555' }}
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Dashboard
          </Link>
        </div>
      </header>

      {/* Content */}
      <main className="max-w-4xl mx-auto px-6 py-12">
        <h1 className="text-3xl font-bold text-black mb-2">Methodology & Algorithms</h1>
        <p className="text-base mb-10" style={{ color: '#666' }}>
          Technical approach behind the GeoFlow-Rescue simulation engine.
        </p>

        {/* Algorithm Cards */}
        <div className="space-y-5">
          {sections.map((section) => (
            <div
              key={section.title}
              className="p-6 rounded-xl transition-all hover:shadow-md"
              style={{ backgroundColor: '#ffffff', border: '1px solid #ddd6c6' }}
            >
              <div className="flex items-center gap-3 mb-3">
                <div
                  className="w-10 h-10 rounded-lg flex items-center justify-center"
                  style={{ backgroundColor: `${section.color}15` }}
                >
                  <section.icon className="w-5 h-5" style={{ color: section.color }} />
                </div>
                <h2 className="text-lg font-bold text-black">{section.title}</h2>
              </div>
              <p className="text-sm leading-relaxed" style={{ color: '#555' }}>
                {section.content}
              </p>
            </div>
          ))}
        </div>

        {/* Limitations */}
        <div
          className="mt-12 p-6 rounded-xl"
          style={{ backgroundColor: '#fef3c7', border: '1px solid #fde68a' }}
        >
          <h2 className="text-lg font-bold mb-4 flex items-center gap-2" style={{ color: '#92400e' }}>
            <AlertCircle className="w-5 h-5" />
            Important Limitations
          </h2>
          <ul className="space-y-3">
            {[
              'This is a prototype platform for demonstration purposes.',
              'Flood simulation uses simplified cellular automata, not full hydrodynamic modeling.',
              'Landslide risk is a susceptibility indicator, not a scientifically validated prediction.',
              'Rainfall data shown is scenario/synthetic unless live IMD integration is explicitly implemented.',
              'Safe route calculation is planned but not yet implemented.',
            ].map((item, i) => (
              <li key={i} className="flex items-start gap-3 text-sm" style={{ color: '#78350f' }}>
                <span className="font-bold mt-0.5" style={{ color: '#d97706' }}>-</span>
                {item}
              </li>
            ))}
          </ul>
        </div>

        {/* CTA */}
        <div className="mt-10 text-center">
          <Link
            to="/dashboard"
            className="inline-flex items-center gap-2 px-8 py-3 rounded-lg text-white font-semibold text-sm transition-all shadow-lg"
            style={{ backgroundColor: '#2563eb' }}
          >
            Open Dashboard
          </Link>
        </div>
      </main>
    </div>
  )
}
