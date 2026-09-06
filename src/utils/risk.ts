import type { RiskLevel } from '@/types'

export function getRiskColor(level: RiskLevel): string {
  const colors: Record<RiskLevel, string> = {
    low: '#22c55e',
    moderate: '#f59e0b',
    high: '#f97316',
    critical: '#ef4444',
  }
  return colors[level]
}

export function getRiskBgClass(level: RiskLevel): string {
  const classes: Record<RiskLevel, string> = {
    low: 'risk-low',
    moderate: 'risk-moderate',
    high: 'risk-high',
    critical: 'risk-critical',
  }
  return classes[level]
}

export function getRiskLabel(level: RiskLevel): string {
  return level.charAt(0).toUpperCase() + level.slice(1)
}

export function scoreToRiskLevel(score: number): RiskLevel {
  if (score < 0.25) return 'low'
  if (score < 0.5) return 'moderate'
  if (score < 0.75) return 'high'
  return 'critical'
}

export function depthToColor(depth: number, maxDepth: number): string {
  const ratio = Math.min(depth / maxDepth, 1)
  if (ratio < 0.25) return 'rgba(59, 130, 246, 0.3)'
  if (ratio < 0.5) return 'rgba(59, 130, 246, 0.5)'
  if (ratio < 0.75) return 'rgba(37, 99, 235, 0.7)'
  return 'rgba(30, 64, 175, 0.9)'
}
