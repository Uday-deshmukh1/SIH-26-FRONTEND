import { create } from 'zustand'

interface MapState {
  cameraPosition: { lat: number; lng: number; height: number }
  zoom: number
  selectedCell: { lat: number; lng: number } | null
  layers: {
    terrain: boolean
    waterDepth: boolean
    floodRisk: boolean
    landslideRisk: boolean
    pooling: boolean
    rainfall: boolean
  }

  setCameraPosition: (pos: { lat: number; lng: number; height: number }) => void
  setZoom: (zoom: number) => void
  setSelectedCell: (cell: { lat: number; lng: number } | null) => void
  toggleLayer: (layer: keyof MapState['layers']) => void
  setLayer: (layer: keyof MapState['layers'], value: boolean) => void
}

export const useMapStore = create<MapState>((set) => ({
  cameraPosition: { lat: 19.076, lng: 73.856, height: 50000 },
  zoom: 10,
  selectedCell: null,
  layers: {
    terrain: true,
    waterDepth: true,
    floodRisk: true,
    landslideRisk: true,
    pooling: true,
    rainfall: false,
  },

  setCameraPosition: (pos) => set({ cameraPosition: pos }),
  setZoom: (zoom) => set({ zoom }),
  setSelectedCell: (cell) => set({ selectedCell: cell }),

  toggleLayer: (layer) =>
    set((state) => ({
      layers: { ...state.layers, [layer]: !state.layers[layer] },
    })),

  setLayer: (layer, value) =>
    set((state) => ({
      layers: { ...state.layers, [layer]: value },
    })),
}))
