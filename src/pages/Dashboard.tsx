import CesiumViewer from '@/components/map/CesiumViewer'
import LayerControl from '@/components/map/LayerControl'
import TerrainInfo from '@/components/map/TerrainInfo'
import SimulationControls from '@/components/simulation/SimulationControls'
import Timeline from '@/components/simulation/Timeline'
import SimulationProgress from '@/components/simulation/SimulationProgress'
import RiskSummary from '@/components/dashboard/RiskSummary'
import FloodRiskCard from '@/components/dashboard/FloodRiskCard'
import LandslideRiskCard from '@/components/dashboard/LandslideRiskCard'
import RainfallCard from '@/components/dashboard/RainfallCard'
import AreaStatus from '@/components/dashboard/AreaStatus'
import AlertPanel from '@/components/alerts/AlertPanel'
import RiskLegend from '@/components/alerts/RiskLegend'
import { useSimulationStore } from '@/store/simulationStore'
import { Shield, Settings, Activity } from 'lucide-react'

export default function Dashboard() {
  const { simulationStatus, simulationResult } = useSimulationStore()

  return (
    <div className="flex flex-col h-screen overflow-hidden" style={{ backgroundColor: '#F5EEDD' }}>
      <SimulationProgress />

      {/* Header */}
      <header
        className="h-14 flex items-center justify-between px-5 shrink-0"
        style={{ backgroundColor: '#F5EEDD', borderBottom: '1px solid #ddd6c6' }}
      >
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ backgroundColor: '#2563eb' }}>
            <Shield className="w-4 h-4 text-white" />
          </div>
          <div>
            <h1 className="text-base font-bold text-black">GeoFlow-Rescue</h1>
            <p className="text-[10px]" style={{ color: '#888' }}>Disaster Simulation Platform</p>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <div
              className="w-2 h-2 rounded-full"
              style={{ backgroundColor: simulationResult ? '#22c55e' : '#ccc' }}
            />
            <span
              className="text-[11px] px-3 py-1 rounded-full font-semibold"
              style={{
                backgroundColor: simulationResult ? '#dcfce7' : simulationStatus.status === 'idle' ? '#ebe4d4' : '#dbeafe',
                color: simulationResult ? '#16a34a' : simulationStatus.status === 'idle' ? '#666' : '#2563eb',
                border: `1px solid ${simulationResult ? '#bbf7d0' : simulationStatus.status === 'idle' ? '#ddd6c6' : '#bfdbfe'}`,
              }}
            >
              {simulationResult ? 'RESULTS LOADED' : simulationStatus.status === 'idle' ? 'STANDBY' : 'PROCESSING'}
            </span>
          </div>
          <button className="p-2 rounded-lg transition-colors" style={{ color: '#888' }}>
            <Settings className="w-4 h-4" />
          </button>
        </div>
      </header>

      {/* Main Content */}
      <div className="flex flex-1 overflow-hidden">
        {/* Left Panel */}
        <aside
          className="w-80 overflow-y-auto shrink-0"
          style={{ backgroundColor: '#ffffff', borderRight: '1px solid #ddd6c6' }}
        >
          <div className="p-4 space-y-4">
            <SimulationControls />
            <RiskSummary />
          </div>
        </aside>

        {/* Center Map */}
        <main className="flex-1 relative overflow-hidden" style={{ backgroundColor: '#d6d0c0' }}>
          <CesiumViewer />
          <LayerControl />
          <TerrainInfo />
          {simulationResult && (
            <div className="absolute bottom-16 left-0 right-0 z-[100]">
              <Timeline />
            </div>
          )}
          {simulationResult && (
            <div className="absolute bottom-0 left-0 right-0 z-[90]">
              <BottomStatsBar />
            </div>
          )}
        </main>

        {/* Right Panel */}
        <aside
          className="w-80 overflow-y-auto shrink-0"
          style={{ backgroundColor: '#ffffff', borderLeft: '1px solid #ddd6c6' }}
        >
          <div className="p-4 space-y-4">
            <FloodRiskCard />
            <LandslideRiskCard />
            <RainfallCard />
            <AreaStatus />
            <AlertPanel />
            <RiskLegend />
          </div>
        </aside>
      </div>
    </div>
  )
}

function BottomStatsBar() {
  const { simulationResult } = useSimulationStore()
  if (!simulationResult) return null

  const { flood, terrain } = simulationResult
  const maxDepth = Math.max(...flood.waterDepth.flat())
  const floodedCells = flood.floodedCells.flat().filter(Boolean).length
  const totalCells = terrain.width * terrain.height
  const poolingCount = flood.firstPooling.length
  const criticalZones = flood.risk.flat().filter((r) => r >= 0.75).length

  const stats = [
    { label: 'Max Depth', value: `${maxDepth.toFixed(2)} m`, color: '#2563eb' },
    { label: 'Flooded Area', value: `${((floodedCells / totalCells) * 100).toFixed(0)}%`, color: '#0891b2' },
    { label: 'Pooling Zones', value: `${poolingCount}`, color: '#d97706' },
    { label: 'Critical Zones', value: `${criticalZones}`, color: '#dc2626' },
  ]

  return (
    <div
      className="mx-4 mb-3 px-5 py-3 flex items-center justify-around"
      style={{ backgroundColor: '#ffffff', border: '1px solid #ddd6c6', borderRadius: '0.75rem' }}
    >
      {stats.map((stat, i) => (
        <div key={stat.label} className="flex items-center gap-6">
          {i > 0 && <div className="w-px h-8" style={{ backgroundColor: '#eee8d8' }} />}
          <div className="text-center">
            <p className="text-[11px] font-medium" style={{ color: '#888' }}>{stat.label}</p>
            <p className="text-sm font-bold" style={{ color: stat.color }}>{stat.value}</p>
          </div>
        </div>
      ))}
    </div>
  )
}
