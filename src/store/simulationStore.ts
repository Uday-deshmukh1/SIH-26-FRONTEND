import { create } from 'zustand'
import type { SimulationResult, SimulationStatus, RainfallConfig } from '@/types'
import { generateMockSimulation, MOCK_REGIONS } from '@/services/api'
import type { Region } from '@/types'

interface SimulationState {
  selectedRegion: Region | null
  regions: Region[]
  rainfall: RainfallConfig
  simulationResult: SimulationResult | null
  simulationStatus: SimulationStatus
  timelinePosition: number
  isPlaying: boolean

  setSelectedRegion: (region: Region | null) => void
  setRainfall: (rainfall: Partial<RainfallConfig>) => void
  runSimulation: () => void
  setTimelinePosition: (pos: number) => void
  setIsPlaying: (playing: boolean) => void
  resetSimulation: () => void
}

export const useSimulationStore = create<SimulationState>((set, get) => ({
  selectedRegion: MOCK_REGIONS[0],
  regions: MOCK_REGIONS,
  rainfall: { amountMm: 120, durationHours: 6, type: 'uniform' },
  simulationResult: null,
  simulationStatus: { id: '', status: 'idle', progress: 0, message: '' },
  timelinePosition: 0,
  isPlaying: false,

  setSelectedRegion: (region) => set({ selectedRegion: region }),

  setRainfall: (partial) =>
    set((state) => ({ rainfall: { ...state.rainfall, ...partial } })),

  runSimulation: () => {
    const { selectedRegion, rainfall } = get()
    if (!selectedRegion) return

    const steps = [
      { status: 'preparing' as const, progress: 10, message: 'Preparing terrain data...' },
      { status: 'analyzing' as const, progress: 25, message: 'Analyzing slope gradients...' },
      { status: 'calculating' as const, progress: 40, message: 'Calculating flow direction...' },
      { status: 'calculating' as const, progress: 55, message: 'Calculating runoff volume...' },
      { status: 'simulating' as const, progress: 70, message: 'Simulating water accumulation...' },
      { status: 'risk' as const, progress: 85, message: 'Computing risk zones...' },
      { status: 'rendering' as const, progress: 95, message: 'Preparing visualization...' },
      { status: 'complete' as const, progress: 100, message: 'Simulation complete' },
    ]

    let step = 0
    const interval = setInterval(() => {
      if (step < steps.length) {
        set({ simulationStatus: { id: 'current', ...steps[step] } })
        step++
      } else {
        clearInterval(interval)
        const result = generateMockSimulation(selectedRegion, rainfall.amountMm, rainfall.durationHours)
        set({
          simulationResult: result,
          simulationStatus: { id: result.simulationId, status: 'complete', progress: 100, message: 'Simulation complete' },
          timelinePosition: 0,
        })
      }
    }, 600)
  },

  setTimelinePosition: (pos) => set({ timelinePosition: pos }),
  setIsPlaying: (playing) => set({ isPlaying: playing }),

  resetSimulation: () =>
    set({
      simulationResult: null,
      simulationStatus: { id: '', status: 'idle', progress: 0, message: '' },
      timelinePosition: 0,
      isPlaying: false,
    }),
}))
