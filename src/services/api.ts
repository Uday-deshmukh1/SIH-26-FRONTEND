import type { SimulationResult, SimulationStatus, Alert, Region } from '@/types'

const API_BASE = '/api/v1'

interface SimulationRequest {
  regionId: string
  rainfallMm: number
  durationHours: number
  rainfallType: 'uniform' | 'spatial'
}

export const simulationApi = {
  async runSimulation(request: SimulationRequest): Promise<SimulationResult> {
    const response = await fetch(`${API_BASE}/simulation/run`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(request),
    })
    if (!response.ok) throw new Error('Simulation failed')
    return response.json()
  },

  async getSimulationStatus(id: string): Promise<SimulationStatus> {
    const response = await fetch(`${API_BASE}/simulation/${id}`)
    if (!response.ok) throw new Error('Failed to get status')
    return response.json()
  },

  async getRegions(): Promise<Region[]> {
    const response = await fetch(`${API_BASE}/regions`)
    if (!response.ok) throw new Error('Failed to fetch regions')
    return response.json()
  },

  async getAlerts(): Promise<Alert[]> {
    const response = await fetch(`${API_BASE}/alerts`)
    if (!response.ok) throw new Error('Failed to fetch alerts')
    return response.json()
  },
}

export const MOCK_REGIONS: Region[] = [
  {
    id: 'maharashtra-western-ghats',
    name: 'Western Ghats',
    state: 'Maharashtra',
    center: [19.076, 73.856],
    bbox: [18.5, 73.0, 20.0, 75.0],
    description: 'Mountainous terrain with high monsoon rainfall',
  },
  {
    id: 'uttarakhand-himalayas',
    name: 'Uttarakhand Himalayas',
    state: 'Uttarakhand',
    center: [30.066, 79.019],
    bbox: [29.5, 78.5, 31.0, 80.0],
    description: 'Himalayan region prone to flash floods and landslides',
  },
  {
    id: 'kerala-ghats',
    name: 'Kerala High Ranges',
    state: 'Kerala',
    center: [10.163, 76.614],
    bbox: [9.5, 76.0, 11.0, 77.5],
    description: 'Western Ghats rainfall catchment area',
  },
  {
    id: 'himachal-kullu',
    name: 'Kullu Valley',
    state: 'Himachal Pradesh',
    center: [31.958, 77.109],
    bbox: [31.5, 76.8, 32.5, 77.5],
    description: 'Valley terrain with river confluence zones',
  },
]

export function generateMockSimulation(region: Region, rainfallMm: number, durationHours: number): SimulationResult {
  const gridWidth = 50
  const gridHeight = 50

  const elevationGrid: number[][] = []
  const waterDepth: number[][] = []
  const floodedCells: boolean[][] = []
  const floodRisk: number[][] = []
  const landslideRisk: number[][] = []

  for (let y = 0; y < gridHeight; y++) {
    const elevRow: number[] = []
    const waterRow: number[] = []
    const floodRow: number[] = []
    const landRow: number[] = []
    const floodBoolRow: boolean[] = []

    for (let x = 0; x < gridWidth; x++) {
      const baseElev = 200 + Math.sin(x * 0.15) * 80 + Math.cos(y * 0.12) * 60
      const ridge = Math.max(0, 1 - Math.sqrt((x - 25) ** 2 + (y - 25) ** 2) / 20) * 150
      const noise = (Math.random() - 0.5) * 30
      const elev = baseElev + ridge + noise

      const depth = Math.max(0, (rainfallMm / 100) * (1 - elev / 500) * (0.5 + Math.random() * 0.5) * 2)
      const isFlooded = depth > 0.1
      const fRisk = isFlooded ? Math.min(1, depth / 2 + Math.random() * 0.3) : 0
      const slope = Math.abs(Math.sin(x * 0.1) * 10 + Math.cos(y * 0.15) * 8)
      const lRisk = Math.min(1, (slope / 15) * 0.5 + (rainfallMm / 200) * 0.3 + (depth / 3) * 0.2)

      elevRow.push(elev)
      waterRow.push(depth)
      floodBoolRow.push(isFlooded)
      floodRow.push(fRisk)
      landRow.push(lRisk)
    }

    elevationGrid.push(elevRow)
    waterDepth.push(waterRow)
    floodedCells.push(floodBoolRow)
    floodRisk.push(floodRow)
    landslideRisk.push(landRow)
  }

  const poolingLocations = []
  for (let i = 0; i < 18; i++) {
    const px = Math.floor(Math.random() * gridWidth)
    const py = Math.floor(Math.random() * gridHeight)
    poolingLocations.push({
      id: `pool_${i}`,
      lat: region.center[0] + (py - gridHeight / 2) * 0.002,
      lng: region.center[1] + (px - gridWidth / 2) * 0.002,
      elevation: elevationGrid[py][px],
      waterDepth: waterDepth[py][px] + Math.random() * 0.5,
      status: (['initial', 'filling', 'full'] as const)[Math.floor(Math.random() * 3)],
    })
  }

  const classifications = landslideRisk.map(row =>
    row.map(score => ({
      level: (score < 0.25 ? 'low' : score < 0.5 ? 'moderate' : score < 0.75 ? 'high' : 'critical') as 'low' | 'moderate' | 'high' | 'critical',
      score,
      slopeContribution: score * 0.5,
      rainfallContribution: score * 0.3,
      waterContribution: score * 0.2,
    }))
  )

  return {
    simulationId: `sim_${Date.now()}`,
    region,
    terrain: {
      width: gridWidth,
      height: gridHeight,
      crs: 'EPSG:4326',
      minElevation: 150,
      maxElevation: 500,
      elevationGrid,
    },
    rainfall: {
      amountMm: rainfallMm,
      durationHours,
      type: 'uniform',
    },
    flood: {
      waterDepth,
      floodedCells,
      risk: floodRisk,
      firstPooling: poolingLocations,
    },
    landslide: {
      risk: landslideRisk,
      classification: classifications,
    },
    metadata: {
      modelType: 'prototype',
      generatedAt: new Date().toISOString(),
    },
  }
}
