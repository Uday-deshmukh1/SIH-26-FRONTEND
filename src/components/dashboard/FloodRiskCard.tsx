import { useSimulationStore } from '@/store/simulationStore'
import { Badge } from '@/components/ui/Badge'
import { Droplets, TrendingUp } from 'lucide-react'
import { scoreToRiskLevel, getRiskLabel } from '@/utils/risk'

export default function FloodRiskCard() {
  const { simulationResult } = useSimulationStore()

  if (!simulationResult) {
    return (
      <div className="p-4 rounded-xl" style={{ backgroundColor: '#ffffff', border: '1px solid #ddd6c6' }}>
        <h3 className="text-xs font-bold uppercase tracking-wider mb-2" style={{ color: '#888' }}>Flood Risk</h3>
        <p className="text-sm" style={{ color: '#999' }}>No data available</p>
      </div>
    )
  }

  const { flood, terrain } = simulationResult
  const maxDepth = Math.max(...flood.waterDepth.flat())
  const floodedCells = flood.floodedCells.flat().filter(Boolean).length
  const totalCells = terrain.width * terrain.height
  const avgRisk = flood.risk.flat().reduce((a, b) => a + b, 0) / totalCells
  const riskLevel = scoreToRiskLevel(avgRisk)

  return (
    <div className="p-4 rounded-xl" style={{ backgroundColor: '#ffffff', border: '1px solid #ddd6c6' }}>
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-xs font-bold uppercase tracking-wider" style={{ color: '#888' }}>Flood Risk</h3>
        <Badge variant={riskLevel}>{getRiskLabel(riskLevel)}</Badge>
      </div>
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Droplets className="w-4 h-4" style={{ color: '#2563eb' }} />
            <span className="text-sm" style={{ color: '#666' }}>Max Depth</span>
          </div>
          <span className="text-sm font-bold text-black">{maxDepth.toFixed(2)} m</span>
        </div>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <TrendingUp className="w-4 h-4" style={{ color: '#0891b2' }} />
            <span className="text-sm" style={{ color: '#666' }}>Flooded Area</span>
          </div>
          <span className="text-sm font-bold text-black">
            {((floodedCells / totalCells) * 100).toFixed(1)}%
          </span>
        </div>
        <div className="w-full rounded-full h-2.5 mt-2" style={{ backgroundColor: '#ebe4d4' }}>
          <div
            className="h-2.5 rounded-full transition-all duration-500"
            style={{ width: `${avgRisk * 100}%`, backgroundColor: '#2563eb' }}
          />
        </div>
      </div>
    </div>
  )
}
