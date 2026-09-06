import { useSimulationStore } from '@/store/simulationStore'
import { Badge } from '@/components/ui/Badge'
import { Mountain } from 'lucide-react'
import { scoreToRiskLevel, getRiskLabel } from '@/utils/risk'

export default function LandslideRiskCard() {
  const { simulationResult } = useSimulationStore()

  if (!simulationResult) {
    return (
      <div className="p-4 rounded-xl" style={{ backgroundColor: '#ffffff', border: '1px solid #ddd6c6' }}>
        <h3 className="text-xs font-bold uppercase tracking-wider mb-2" style={{ color: '#888' }}>Landslide Risk</h3>
        <p className="text-sm" style={{ color: '#999' }}>No data available</p>
      </div>
    )
  }

  const { landslide, terrain } = simulationResult
  const avgRisk = landslide.risk.flat().reduce((a, b) => a + b, 0) / (terrain.width * terrain.height)
  const riskLevel = scoreToRiskLevel(avgRisk)

  const criticalZones = landslide.classification
    .flat()
    .filter((c) => c.level === 'critical' || c.level === 'high').length

  return (
    <div className="p-4 rounded-xl" style={{ backgroundColor: '#ffffff', border: '1px solid #ddd6c6' }}>
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-xs font-bold uppercase tracking-wider" style={{ color: '#888' }}>Landslide Risk</h3>
        <Badge variant={riskLevel}>{getRiskLabel(riskLevel)}</Badge>
      </div>
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Mountain className="w-4 h-4" style={{ color: '#d97706' }} />
            <span className="text-sm" style={{ color: '#666' }}>Susceptibility</span>
          </div>
          <span className="text-sm font-bold capitalize text-black">{getRiskLabel(riskLevel)}</span>
        </div>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="w-4 h-4 flex items-center justify-center text-xs font-bold" style={{ color: '#dc2626' }}>!</span>
            <span className="text-sm" style={{ color: '#666' }}>High/Critical Zones</span>
          </div>
          <span className="text-sm font-bold text-black">{criticalZones}</span>
        </div>
        <p className="text-xs italic pt-1" style={{ color: '#aaa' }}>
          Prototype susceptibility indicator
        </p>
      </div>
    </div>
  )
}
