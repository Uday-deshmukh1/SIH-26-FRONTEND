import { AlertTriangle } from 'lucide-react'

const legendItems = [
  { level: 'LOW', color: '#22c55e', description: 'Minimal risk' },
  { level: 'MODERATE', color: '#eab308', description: 'Elevated risk' },
  { level: 'HIGH', color: '#f97316', description: 'Significant risk' },
  { level: 'CRITICAL', color: '#ef4444', description: 'Severe risk' },
]

export default function RiskLegend() {
  return (
    <div className="p-4 rounded-xl" style={{ backgroundColor: '#ffffff', border: '1px solid #ddd6c6' }}>
      <div className="flex items-center gap-2 mb-3">
        <AlertTriangle className="w-4 h-4" style={{ color: '#d97706' }} />
        <h3 className="text-xs font-bold uppercase tracking-wider" style={{ color: '#888' }}>Risk Legend</h3>
      </div>
      <div className="space-y-2.5">
        {legendItems.map((item) => (
          <div key={item.level} className="flex items-center gap-3">
            <div
              className="w-3 h-3 rounded-full shrink-0"
              style={{ backgroundColor: item.color }}
            />
            <span className="text-xs font-bold uppercase tracking-wider w-20 text-black">{item.level}</span>
            <span className="text-xs" style={{ color: '#888' }}>{item.description}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
