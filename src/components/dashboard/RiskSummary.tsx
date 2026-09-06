import { useSimulationStore } from '@/store/simulationStore'
import { scoreToRiskLevel, getRiskLabel } from '@/utils/risk'
import { Badge } from '@/components/ui/Badge'
import { AlertTriangle, Droplets, Mountain, MapPin } from 'lucide-react'

export default function RiskSummary() {
  const { simulationResult } = useSimulationStore()

  if (!simulationResult) {
    return (
      <div className="text-center py-10">
        <AlertTriangle className="w-10 h-10 mx-auto mb-3" style={{ color: '#ccc' }} />
        <p className="text-sm font-medium" style={{ color: '#999' }}>
          Run a simulation to view risk summary
        </p>
      </div>
    )
  }

  const { flood, landslide, terrain } = simulationResult

  const maxDepth = Math.max(...flood.waterDepth.flat())
  const avgFloodRisk = flood.risk.flat().reduce((a, b) => a + b, 0) / (terrain.width * terrain.height)
  const avgLandslideRisk = landslide.risk.flat().reduce((a, b) => a + b, 0) / (terrain.width * terrain.height)
  const poolingCount = flood.firstPooling.length

  const floodLevel = scoreToRiskLevel(avgFloodRisk)
  const landLevel = scoreToRiskLevel(avgLandslideRisk)

  const stats = [
    { label: 'Flood Risk', value: getRiskLabel(floodLevel), level: floodLevel, icon: Droplets, color: '#2563eb' },
    { label: 'Landslide Risk', value: getRiskLabel(landLevel), level: landLevel, icon: Mountain, color: '#d97706' },
    { label: 'Max Water Depth', value: `${maxDepth.toFixed(2)} m`, icon: Droplets, color: '#0891b2' },
    { label: 'Pooling Zones', value: `${poolingCount} locations`, icon: MapPin, color: '#7c3aed' },
  ]

  return (
    <div
      className="p-4 rounded-xl"
      style={{ backgroundColor: '#ffffff', border: '1px solid #ddd6c6' }}
    >
      <h3 className="text-xs font-bold uppercase tracking-wider mb-4" style={{ color: '#888' }}>
        Risk Summary
      </h3>
      <div className="space-y-3">
        {stats.map((stat) => (
          <div key={stat.label} className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div
                className="w-8 h-8 rounded-lg flex items-center justify-center"
                style={{ backgroundColor: `${stat.color}10` }}
              >
                <stat.icon className="w-4 h-4" style={{ color: stat.color }} />
              </div>
              <span className="text-sm font-medium" style={{ color: '#555' }}>{stat.label}</span>
            </div>
            {stat.level ? (
              <Badge variant={stat.level as any}>{stat.value}</Badge>
            ) : (
              <span className="text-sm font-bold text-black">{stat.value}</span>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}
