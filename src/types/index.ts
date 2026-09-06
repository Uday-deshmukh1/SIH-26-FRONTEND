export interface TerrainData {
  width: number
  height: number
  crs: string
  minElevation: number
  maxElevation: number
  elevationGrid: number[][]
}

export interface SimulationRegion {
  name: string
  state: string
  bbox: [number, number, number, number]
  center: [number, number]
}

export interface RainfallConfig {
  amountMm: number
  durationHours: number
  type: 'uniform' | 'spatial'
}

export interface FloodData {
  waterDepth: number[][]
  floodedCells: boolean[][]
  risk: number[][]
  firstPooling: PoolingLocation[]
}

export interface PoolingLocation {
  id: string
  lat: number
  lng: number
  elevation: number
  waterDepth: number
  status: 'initial' | 'filling' | 'full' | 'spilling'
}

export interface LandslideData {
  risk: number[][]
  classification: RiskClassification[][]
}

export interface RiskClassification {
  level: 'low' | 'moderate' | 'high' | 'critical'
  score: number
  slopeContribution: number
  rainfallContribution: number
  waterContribution: number
}

export interface SimulationResult {
  simulationId: string
  region: SimulationRegion
  terrain: TerrainData
  rainfall: RainfallConfig
  flood: FloodData
  landslide: LandslideData
  metadata: {
    modelType: 'prototype'
    generatedAt: string
  }
}

export interface SimulationStatus {
  id: string
  status: 'idle' | 'preparing' | 'analyzing' | 'calculating' | 'simulating' | 'risk' | 'rendering' | 'complete' | 'error'
  progress: number
  message: string
}

export type RiskLevel = 'low' | 'moderate' | 'high' | 'critical'

export interface Alert {
  id: string
  type: 'flood' | 'landslide' | 'pooling'
  severity: RiskLevel
  message: string
  timestamp: string
  lat?: number
  lng?: number
}

export interface Region {
  id: string
  name: string
  state: string
  center: [number, number]
  bbox: [number, number, number, number]
  description: string
}
