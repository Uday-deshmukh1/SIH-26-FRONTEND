import { useSimulationStore } from '@/store/simulationStore'
import { Button } from '@/components/ui/Button'
import { Slider } from '@/components/ui/Slider'
import { MapPin, CloudRain, Play, RotateCcw } from 'lucide-react'
import { MOCK_REGIONS } from '@/services/api'
import { cn } from '@/utils/cn'

export default function SimulationControls() {
  const {
    selectedRegion,
    setSelectedRegion,
    rainfall,
    setRainfall,
    simulationStatus,
    simulationResult,
    runSimulation,
    resetSimulation,
  } = useSimulationStore()

  const isRunning = simulationStatus.status !== 'idle' && simulationStatus.status !== 'complete' && simulationStatus.status !== 'error'

  return (
    <div className="p-4 rounded-xl" style={{ backgroundColor: '#ffffff', border: '1px solid #ddd6c6' }}>
      <div className="flex items-center gap-2 mb-5">
        <div className="w-2 h-2 rounded-full animate-pulse-slow" style={{ backgroundColor: '#2563eb' }} />
        <h3 className="text-xs font-bold uppercase tracking-wider" style={{ color: '#888' }}>Control Panel</h3>
      </div>

      <div className="space-y-5">
        {/* Region */}
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <MapPin className="w-3.5 h-3.5" style={{ color: '#2563eb' }} />
            <label className="text-xs font-bold uppercase tracking-wider" style={{ color: '#888' }}>Region</label>
          </div>
          <select
            value={selectedRegion?.id || ''}
            onChange={(e) => {
              const region = MOCK_REGIONS.find((r) => r.id === e.target.value)
              setSelectedRegion(region || null)
            }}
            className="w-full border rounded-lg px-3 py-2.5 text-sm text-black focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            style={{ backgroundColor: '#ffffff', borderColor: '#ddd6c6' }}
          >
            {MOCK_REGIONS.map((region) => (
              <option key={region.id} value={region.id}>
                {region.name} - {region.state}
              </option>
            ))}
          </select>
          {selectedRegion && (
            <p className="text-xs" style={{ color: '#999' }}>{selectedRegion.description}</p>
          )}
        </div>

        {/* Rainfall */}
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <CloudRain className="w-3.5 h-3.5" style={{ color: '#0891b2' }} />
            <label className="text-xs font-bold uppercase tracking-wider" style={{ color: '#888' }}>Rainfall</label>
          </div>
          <Slider
            label="Amount"
            value={rainfall.amountMm}
            min={10}
            max={300}
            step={5}
            unit=" mm"
            onChange={(e) => setRainfall({ amountMm: Number(e.target.value) })}
          />
          <Slider
            label="Duration"
            value={rainfall.durationHours}
            min={1}
            max={24}
            step={1}
            unit=" hours"
            onChange={(e) => setRainfall({ durationHours: Number(e.target.value) })}
          />
          <div className="space-y-1.5">
            <label className="text-xs font-bold uppercase tracking-wider" style={{ color: '#888' }}>Type</label>
            <div className="flex gap-2">
              {(['uniform', 'spatial'] as const).map((type) => (
                <button
                  key={type}
                  onClick={() => setRainfall({ type })}
                  className={cn(
                    'flex-1 px-3 py-2 rounded-lg text-xs font-semibold transition-colors',
                    rainfall.type === type
                      ? 'text-blue-700'
                      : 'text-gray-600'
                  )}
                  style={{
                    backgroundColor: rainfall.type === type ? '#dbeafe' : '#f5f0e5',
                    border: `1px solid ${rainfall.type === type ? '#bfdbfe' : '#ddd6c6'}`,
                  }}
                >
                  {type.charAt(0).toUpperCase() + type.slice(1)}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Status */}
        {isRunning && (
          <div className="p-3 rounded-lg" style={{ backgroundColor: '#f0f9ff', border: '1px solid #e0f2fe' }}>
            <div className="flex items-center gap-2 mb-2">
              <div className="animate-spin w-4 h-4 border-2 border-blue-600 border-t-transparent rounded-full" />
              <span className="text-sm font-medium" style={{ color: '#2563eb' }}>{simulationStatus.message}</span>
            </div>
            <div className="w-full rounded-full h-2" style={{ backgroundColor: '#e0f2fe' }}>
              <div
                className="h-2 rounded-full transition-all duration-300"
                style={{ width: `${simulationStatus.progress}%`, backgroundColor: '#2563eb' }}
              />
            </div>
            <p className="text-xs text-right mt-1" style={{ color: '#888' }}>{simulationStatus.progress}%</p>
          </div>
        )}

        {/* Buttons */}
        <div className="space-y-2">
          <Button
            onClick={runSimulation}
            disabled={isRunning || !selectedRegion}
            className="w-full"
            size="lg"
          >
            {isRunning ? (
              <span className="flex items-center gap-2">
                <div className="animate-spin w-4 h-4 border-2 border-white border-t-transparent rounded-full" />
                Running...
              </span>
            ) : (
              <span className="flex items-center gap-2">
                <Play className="w-4 h-4" />
                Run Simulation
              </span>
            )}
          </Button>
          {simulationResult && (
            <Button onClick={resetSimulation} variant="outline" className="w-full" size="sm">
              <RotateCcw className="w-3.5 h-3.5 mr-2" />
              Reset
            </Button>
          )}
        </div>

        <p className="text-xs italic text-center" style={{ color: '#ccc' }}>
          Prototype scenario data
        </p>
      </div>
    </div>
  )
}
