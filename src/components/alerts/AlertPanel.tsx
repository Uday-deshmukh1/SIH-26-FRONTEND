import { useSimulationStore } from '@/store/simulationStore'
import { AlertTriangle, Droplets, Mountain, MapPin } from 'lucide-react'
import { Badge } from '@/components/ui/Badge'
import { cn } from '@/utils/cn'
import { motion, AnimatePresence } from 'framer-motion'

export default function AlertPanel() {
  const { simulationResult } = useSimulationStore()

  if (!simulationResult) return null

  const { flood, landslide, terrain } = simulationResult
  const alerts: Array<{
    id: string
    type: 'flood' | 'landslide' | 'pooling'
    severity: 'low' | 'moderate' | 'high' | 'critical'
    message: string
    icon: typeof AlertTriangle
  }> = []

  const avgFloodRisk = flood.risk.flat().reduce((a, b) => a + b, 0) / (terrain.width * terrain.height)
  if (avgFloodRisk >= 0.5) {
    alerts.push({
      id: 'flood-warning',
      type: 'flood',
      severity: avgFloodRisk >= 0.75 ? 'critical' : 'high',
      message: `High flood-risk zone - ${(avgFloodRisk * 100).toFixed(0)}% average risk`,
      icon: Droplets,
    })
  }

  const avgLandslideRisk = landslide.risk.flat().reduce((a, b) => a + b, 0) / (terrain.width * terrain.height)
  if (avgLandslideRisk >= 0.5) {
    alerts.push({
      id: 'landslide-warning',
      type: 'landslide',
      severity: avgLandslideRisk >= 0.75 ? 'critical' : 'high',
      message: `Elevated landslide susceptibility detected`,
      icon: Mountain,
    })
  }

  if (flood.firstPooling.length > 0) {
    alerts.push({
      id: 'pooling-warning',
      type: 'pooling',
      severity: flood.firstPooling.length > 10 ? 'high' : 'moderate',
      message: `${flood.firstPooling.length} pooling locations detected`,
      icon: MapPin,
    })
  }

  if (alerts.length === 0) return null

  return (
    <div className="p-4 rounded-xl" style={{ backgroundColor: '#ffffff', border: '1px solid #ddd6c6' }}>
      <div className="flex items-center gap-2 mb-3">
        <AlertTriangle className="w-4 h-4" style={{ color: '#d97706' }} />
        <h3 className="text-xs font-bold uppercase tracking-wider" style={{ color: '#888' }}>Active Alerts</h3>
      </div>
      <AnimatePresence>
        <div className="space-y-2">
          {alerts.map((alert) => (
            <motion.div
              key={alert.id}
              initial={{ opacity: 0, y: -5 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -5 }}
              className={cn(
                'flex items-start gap-3 p-3 rounded-lg',
                alert.severity === 'critical' && 'bg-red-50 border border-red-200',
                alert.severity === 'high' && 'bg-orange-50 border border-orange-200',
                alert.severity === 'moderate' && 'bg-amber-50 border border-amber-200',
                alert.severity === 'low' && 'bg-green-50 border border-green-200'
              )}
            >
              <alert.icon className={cn(
                'w-4 h-4 mt-0.5 shrink-0',
                alert.severity === 'critical' && 'text-red-600',
                alert.severity === 'high' && 'text-orange-600',
                alert.severity === 'moderate' && 'text-amber-600',
                alert.severity === 'low' && 'text-green-600'
              )} />
              <div className="flex-1 min-w-0">
                <Badge variant={alert.severity} className="mb-1">{alert.severity}</Badge>
                <p className="text-sm text-black">{alert.message}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </AnimatePresence>
    </div>
  )
}
