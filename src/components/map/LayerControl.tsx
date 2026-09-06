import { useMapStore } from '@/store/mapStore'
import {
  Mountain, Droplets, AlertTriangle, Layers, CloudRain, MapPin, Eye, EyeOff
} from 'lucide-react'
import { cn } from '@/utils/cn'

const layerConfig = [
  { key: 'terrain' as const, label: '3D Terrain', icon: Mountain },
  { key: 'waterDepth' as const, label: 'Water Depth', icon: Droplets },
  { key: 'floodRisk' as const, label: 'Flood Risk', icon: AlertTriangle },
  { key: 'landslideRisk' as const, label: 'Landslide Risk', icon: Mountain },
  { key: 'pooling' as const, label: 'First Pooling', icon: MapPin },
  { key: 'rainfall' as const, label: 'Rainfall', icon: CloudRain },
]

export default function LayerControl() {
  const { layers, toggleLayer } = useMapStore()

  return (
    <div className="absolute top-4 right-4 z-[100]">
      <div
        className="p-3 w-52"
        style={{ backgroundColor: '#ffffff', border: '1px solid #ddd6c6', borderRadius: '0.75rem' }}
      >
        <div className="flex items-center gap-2 mb-3 pb-2" style={{ borderBottom: '1px solid #eee8d8' }}>
          <Layers className="w-4 h-4" style={{ color: '#2563eb' }} />
          <span className="text-xs font-bold uppercase tracking-wider text-black">Layers</span>
        </div>
        <div className="space-y-0.5">
          {layerConfig.map(({ key, label, icon: Icon }) => (
            <button
              key={key}
              onClick={() => toggleLayer(key)}
              className={cn(
                'flex items-center gap-2.5 w-full px-2.5 py-2 rounded-lg text-sm transition-colors',
                layers[key]
                  ? 'bg-blue-50 text-blue-700 font-medium'
                  : 'text-gray-600 hover:bg-gray-50'
              )}
            >
              <Icon className="w-3.5 h-3.5" />
              <span className="flex-1 text-left">{label}</span>
              {layers[key] ? (
                <Eye className="w-3.5 h-3.5 opacity-50" />
              ) : (
                <EyeOff className="w-3.5 h-3.5 opacity-30" />
              )}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
