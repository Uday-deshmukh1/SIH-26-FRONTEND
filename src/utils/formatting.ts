export function formatNumber(value: number, decimals: number = 1): string {
  return value.toFixed(decimals)
}

export function formatMeters(value: number): string {
  return `${value.toFixed(2)} m`
}

export function formatKm2(value: number): string {
  return `${value.toFixed(2)} km²`
}

export function formatPercent(value: number): string {
  return `${(value * 100).toFixed(0)}%`
}

export function formatCoordinate(lat: number, lng: number): string {
  const latDir = lat >= 0 ? 'N' : 'S'
  const lngDir = lng >= 0 ? 'E' : 'W'
  return `${Math.abs(lat).toFixed(4)}°${latDir}, ${Math.abs(lng).toFixed(4)}°${lngDir}`
}

export function formatTimestamp(iso: string): string {
  return new Date(iso).toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
  })
}
