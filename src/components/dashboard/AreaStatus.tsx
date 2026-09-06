import { useSimulationStore } from '@/store/simulationStore'
import { formatNumber } from '@/utils/formatting'
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer
} from 'recharts'

export default function AreaStatus() {
  const { simulationResult } = useSimulationStore()

  if (!simulationResult) return null

  const { flood, terrain } = simulationResult
  const floodedCells = flood.floodedCells.flat().filter(Boolean).length
  const totalCells = terrain.width * terrain.height
  const pooledCells = flood.firstPooling.length
  const criticalZones = flood.risk.flat().filter((r) => r >= 0.75).length

  const chartData = Array.from({ length: 20 }, (_, i) => ({
    depth: `${(i * 0.1).toFixed(1)}m`,
    count: flood.waterDepth.flat().filter((d) => d >= i * 0.1 && d < (i + 1) * 0.1).length,
  }))

  return (
    <div className="p-4 rounded-xl" style={{ backgroundColor: '#ffffff', border: '1px solid #ddd6c6' }}>
      <h3 className="text-xs font-bold uppercase tracking-wider mb-4" style={{ color: '#888' }}>Area Status</h3>
      <div className="space-y-3">
        <div className="grid grid-cols-2 gap-3">
          <div className="text-center p-3 rounded-lg" style={{ backgroundColor: '#f0f9ff', border: '1px solid #e0f2fe' }}>
            <p className="text-2xl font-bold" style={{ color: '#2563eb' }}>
              {formatNumber((floodedCells / totalCells) * 100, 0)}%
            </p>
            <p className="text-xs font-medium" style={{ color: '#888' }}>Flooded</p>
          </div>
          <div className="text-center p-3 rounded-lg" style={{ backgroundColor: '#fffbeb', border: '1px solid #fef3c7' }}>
            <p className="text-2xl font-bold" style={{ color: '#d97706' }}>{pooledCells}</p>
            <p className="text-xs font-medium" style={{ color: '#888' }}>Pooling Zones</p>
          </div>
        </div>
        <div className="text-center p-3 rounded-lg" style={{ backgroundColor: '#fef2f2', border: '1px solid #fecaca' }}>
          <p className="text-2xl font-bold" style={{ color: '#dc2626' }}>{criticalZones}</p>
          <p className="text-xs font-medium" style={{ color: '#888' }}>Critical Risk Zones</p>
        </div>
        <div className="h-28 mt-2">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#eee8d8" />
              <XAxis
                dataKey="depth"
                tick={{ fontSize: 9, fill: '#999' }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis hide />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#ffffff',
                  border: '1px solid #ddd6c6',
                  borderRadius: '8px',
                  fontSize: '11px',
                  color: '#000',
                }}
              />
              <Area
                type="monotone"
                dataKey="count"
                stroke="#2563eb"
                fill="#2563eb"
                fillOpacity={0.1}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  )
}
