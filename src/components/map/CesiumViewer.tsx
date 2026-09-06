import { useEffect, useRef, useState } from 'react'
import { useMapStore } from '@/store/mapStore'
import { useSimulationStore } from '@/store/simulationStore'
import * as Cesium from 'cesium'

Cesium.Ion.defaultAccessToken = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJub25jZSI6Ik90eGo3YXdLTUVaUnZlc3UiLCJqdGkiOiJlOGQ2ODg4YS1kNmM1LTQ1ZDMtYTUyMi01ZGI1YzRiM2Q5NTgiLCJpZCI6NDgxNTIwLCJzdWIiOiJ1ZGF5X2Rlc2htdWtoIiwiaXNzIjoiaHR0cHM6Ly9hcGkuY2VzaXVtLmNvbSIsImF1ZCI6InNpaCB1ZGF5IiwiaWF0IjoxNzg4NjMyOTQyfQ.maTdLpIjsnHT_FDiwWC24TWF7leDH5sQIrRW6v6DeOA'

export default function CesiumViewer() {
  const containerRef = useRef<HTMLDivElement>(null)
  const viewerRef = useRef<Cesium.Viewer | null>(null)
  const { layers } = useMapStore()
  const { simulationResult, selectedRegion } = useSimulationStore()
  const [viewerReady, setViewerReady] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (!containerRef.current || viewerRef.current) return

    try {
      const viewer = new Cesium.Viewer(containerRef.current, {
        baseLayerPicker: false,
        geocoder: false,
        homeButton: false,
        sceneModePicker: false,
        navigationHelpButton: false,
        animation: false,
        timeline: false,
        fullscreenButton: false,
        vrButton: false,
        infoBox: false,
        selectionIndicator: false,
        shadows: false,
        shouldAnimate: true,
      })

      viewer.scene.backgroundColor = Cesium.Color.fromCssColorString('#d6d0c0')
      viewer.scene.fog.enabled = true
      viewer.scene.fog.density = 0.0002

      if (selectedRegion) {
        viewer.camera.flyTo({
          destination: Cesium.Cartesian3.fromDegrees(
            selectedRegion.center[1],
            selectedRegion.center[0],
            50000
          ),
          orientation: {
            heading: 0,
            pitch: Cesium.Math.toRadians(-45),
            roll: 0,
          },
          duration: 2,
        })
      }

      viewerRef.current = viewer
      setViewerReady(true)
    } catch (e: any) {
      console.error('CesiumViewer init error:', e)
      setError(e.message || 'Failed to initialize 3D viewer')
    }

    return () => {
      if (viewerRef.current && !viewerRef.current.isDestroyed()) {
        viewerRef.current.destroy()
        viewerRef.current = null
      }
    }
  }, [])

  useEffect(() => {
    if (!viewerRef.current || !simulationResult || !viewerReady) return

    const viewer = viewerRef.current
    viewer.entities.removeAll()

    if (layers.waterDepth) {
      addWaterDepthLayer(viewer, simulationResult)
    }

    if (layers.pooling && simulationResult.flood.firstPooling) {
      addPoolingMarkers(viewer, simulationResult.flood.firstPooling)
    }
  }, [simulationResult, layers, viewerReady])

  return (
    <div className="relative w-full h-full">
      <div ref={containerRef} className="w-full h-full" />
      {!viewerReady && !error && (
        <div className="absolute inset-0 flex items-center justify-center" style={{ backgroundColor: '#ebe4d4' }}>
          <div className="text-center">
            <div className="animate-spin w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full mx-auto mb-4" />
            <p style={{ color: '#666' }}>Loading 3D terrain viewer...</p>
          </div>
        </div>
      )}
      {error && (
        <div className="absolute inset-0 flex items-center justify-center" style={{ backgroundColor: '#ebe4d4' }}>
          <div className="text-center p-8 max-w-md" style={{ backgroundColor: '#ffffff', border: '1px solid #ddd6c6', borderRadius: '0.5rem' }}>
            <p className="text-red-600 font-semibold mb-2">Failed to load 3D viewer</p>
            <p className="text-sm mb-4" style={{ color: '#666' }}>{error}</p>
            <button
              onClick={() => window.location.reload()}
              className="px-4 py-2 bg-blue-600 text-white rounded-md text-sm hover:bg-blue-700"
            >
              Retry
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

function addWaterDepthLayer(viewer: Cesium.Viewer, result: any) {
  const { terrain, flood } = result
  const { center } = result.region

  for (let y = 0; y < terrain.height; y += 2) {
    for (let x = 0; x < terrain.width; x += 2) {
      const depth = flood.waterDepth[y]?.[x] || 0
      if (depth > 0.1) {
        const lat = center[0] + (y - terrain.height / 2) * 0.002
        const lng = center[1] + (x - terrain.width / 2) * 0.002

        const alpha = Math.min(0.8, depth / 2 + 0.1)

        viewer.entities.add({
          position: Cesium.Cartesian3.fromDegrees(lng, lat, terrain.elevationGrid[y][x] + depth * 0.5),
          box: {
            dimensions: new Cesium.Cartesian3(80, 80, depth * 2),
            material: Cesium.Color.fromCssColorString('rgba(59, 130, 246, 0.5)').withAlpha(alpha),
          },
        })
      }
    }
  }
}

function addPoolingMarkers(viewer: Cesium.Viewer, locations: any[]) {
  locations.forEach((loc) => {
    viewer.entities.add({
      position: Cesium.Cartesian3.fromDegrees(loc.lng, loc.lat, loc.elevation + 20),
      point: {
        pixelSize: 12,
        color: Cesium.Color.BLUE.withAlpha(0.8),
        outlineColor: Cesium.Color.WHITE,
        outlineWidth: 2,
        heightReference: Cesium.HeightReference.CLAMP_TO_GROUND,
      },
      label: {
        text: `${loc.waterDepth.toFixed(2)}m`,
        font: '12px Inter, sans-serif',
        fillColor: Cesium.Color.BLACK,
        outlineColor: Cesium.Color.WHITE,
        outlineWidth: 2,
        style: Cesium.LabelStyle.FILL_AND_OUTLINE,
        verticalOrigin: Cesium.VerticalOrigin.BOTTOM,
        pixelOffset: new Cesium.Cartesian2(0, -15),
      },
    })
  })
}
