import { useMapStore } from '@/store/mapStore'
import { useSimulationStore } from '@/store/simulationStore'
import { formatCoordinate, formatMeters } from '@/utils/formatting'
import { MapPin, Mountain, Droplets, AlertTriangle } from 'lucide-react'
import { scoreToRiskLevel, getRiskLabel } from '@/utils/risk'
import { Badge } from '@/components/ui/Badge'

export default function TerrainInfo() {
  const { selectedCell } = useMapStore()
  const { simulationResult } = useSimulationStore()

  if (!selectedCell || !simulationResult) return null

  const { lat, lng } = selectedCell
  const { terrain, flood, landslide } = simulationResult

  const gridX = Math.floor((lng - simulationResult.region.center[1]) / 0.002 + terrain.width / 2)
  const gridY = Math.floor((lat - simulationResult.region.center[0]) / 0.002 + terrain.height / 2)

  const inBounds = gridX >= 0 && gridX < terrain.width && gridY >= 0 && gridY < terrain.height

  if (!inBounds) return null

  const elevation = terrain.elevationGrid[gridY]?.[gridX] || 0
  const depth = flood.waterDepth[gridY]?.[gridX] || 0
  const floodRisk = flood.risk[gridY]?.[gridX] || 0
  const landslideRisk = landslide.risk[gridY]?.[gridX] || 0

  const floodLevel = scoreToRiskLevel(floodRisk)
  const landLevel = scoreToRiskLevel(landslideRisk)

  return (
    <div className="absolute bottom-24 left-4 z-[100]">
      <div
        className="p-4 w-64 animate-slide-up"
        style={{ backgroundColor: '#ffffff', border: '1px solid #ddd6c6', borderRadius: '0.75rem' }}
      >
        <div className="flex items-center gap-2 mb-3 pb-2" style={{ borderBottom: '1px solid #eee8d8' }}>
          <MapPin className="w-4 h-4" style={{ color: '#2563eb' }} />
          <span className="text-xs font-bold uppercase tracking-wider text-black">Location Info</span>
        </div>
        <p className="text-xs mb-3 font-mono" style={{ color: '#999' }}>
          {formatCoordinate(lat, lng)}
        </p>
        <div className="space-y-2.5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Mountain className="w-4 h-4" style={{ color: '#22c55e' }} />
              <span className="text-sm" style={{ color: '#666' }}>Elevation</span>
            </div>
            <span className="text-sm font-bold text-black">{formatMeters(elevation)}</span>
          </div>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Droplets className="w-4 h-4" style={{ color: '#2563eb' }} />
              <span className="text-sm" style={{ color: '#666' }}>Water Depth</span>
            </div>
            <span className="text-sm font-bold text-black">{formatMeters(depth)}</span>
          </div>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <AlertTriangle className="w-4 h-4" style={{ color: '#d97706' }} />
              <span className="text-sm" style={{ color: '#666' }}>Flood Risk</span>
            </div>
            <Badge variant={floodLevel}>{getRiskLabel(floodLevel)}</Badge>
          </div>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <AlertTriangle className="w-4 h-4" style={{ color: '#f97316' }} />
              <span className="text-sm" style={{ color: '#666' }}>Landslide Risk</span>
            </div>
            <Badge variant={landLevel}>{getRiskLabel(landLevel)}</Badge>
          </div>
        </div>
      </div>
    </div>
  )
}
