import { useSimulationStore } from '@/store/simulationStore'
import { CloudRain, Clock } from 'lucide-react'
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell
} from 'recharts'

export default function RainfallCard() {
  const { simulationResult, rainfall } = useSimulationStore()

  if (!simulationResult) {
    return (
      <div className="p-4 rounded-xl" style={{ backgroundColor: '#ffffff', border: '1px solid #ddd6c6' }}>
        <h3 className="text-xs font-bold uppercase tracking-wider mb-2" style={{ color: '#888' }}>Rainfall</h3>
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-sm" style={{ color: '#666' }}>Amount</span>
            <span className="text-sm font-bold text-black">{rainfall.amountMm} mm</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-sm" style={{ color: '#666' }}>Duration</span>
            <span className="text-sm font-bold text-black">{rainfall.durationHours} hours</span>
          </div>
        </div>
      </div>
    )
  }

  const chartData = Array.from({ length: rainfall.durationHours }, (_, i) => ({
    hour: `${i + 1}h`,
    intensity: rainfall.amountMm / rainfall.durationHours,
  }))

  return (
    <div className="p-4 rounded-xl" style={{ backgroundColor: '#ffffff', border: '1px solid #ddd6c6' }}>
      <div className="flex items-center gap-2 mb-4">
        <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ backgroundColor: '#dbeafe' }}>
          <CloudRain className="w-4 h-4" style={{ color: '#2563eb' }} />
        </div>
        <h3 className="text-xs font-bold uppercase tracking-wider" style={{ color: '#888' }}>Rainfall</h3>
      </div>
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-sm" style={{ color: '#666' }}>Total</span>
          <span className="text-sm font-bold text-black">{rainfall.amountMm} mm</span>
        </div>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5" style={{ color: '#888' }} />
            <span className="text-sm" style={{ color: '#666' }}>Duration</span>
          </div>
          <span className="text-sm font-bold text-black">{rainfall.durationHours}h</span>
        </div>
        <div className="h-28 mt-3">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData} barSize={14}>
              <CartesianGrid strokeDasharray="3 3" stroke="#eee8d8" />
              <XAxis
                dataKey="hour"
                tick={{ fontSize: 10, fill: '#999' }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis hide />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#ffffff',
                  border: '1px solid #ddd6c6',
                  borderRadius: '8px',
                  fontSize: '12px',
                  color: '#000',
                }}
              />
              <Bar dataKey="intensity" radius={[4, 4, 0, 0]}>
                {chartData.map((_, index) => (
                  <Cell key={index} fill="#2563eb" />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
        <p className="text-xs italic" style={{ color: '#bbb' }}>Scenario / prototype data</p>
      </div>
    </div>
  )
}
