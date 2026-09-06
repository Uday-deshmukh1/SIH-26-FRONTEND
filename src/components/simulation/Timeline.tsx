import { useEffect, useRef } from 'react'
import { useSimulationStore } from '@/store/simulationStore'
import { Play, Pause, SkipBack, SkipForward } from 'lucide-react'

export default function Timeline() {
  const {
    simulationResult,
    timelinePosition,
    setTimelinePosition,
    isPlaying,
    setIsPlaying,
  } = useSimulationStore()
  const intervalRef = useRef<number | null>(null)

  const duration = simulationResult?.rainfall.durationHours || 6
  const maxSteps = duration * 10

  useEffect(() => {
    if (isPlaying) {
      intervalRef.current = window.setInterval(() => {
        setTimelinePosition(Math.min(timelinePosition + 1, maxSteps))
      }, 200)
    }
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current)
    }
  }, [isPlaying, timelinePosition, maxSteps])

  useEffect(() => {
    if (timelinePosition >= maxSteps) {
      setIsPlaying(false)
    }
  }, [timelinePosition, maxSteps])

  if (!simulationResult) return null

  const currentHour = ((timelinePosition / maxSteps) * duration).toFixed(1)

  return (
    <div
      className="mx-4 px-5 py-3"
      style={{ backgroundColor: '#ffffff', border: '1px solid #ddd6c6', borderRadius: '0.75rem' }}
    >
      <div className="flex items-center gap-4">
        {/* Controls */}
        <div className="flex items-center gap-1">
          <button
            onClick={() => setTimelinePosition(0)}
            className="w-8 h-8 rounded-lg flex items-center justify-center transition-colors hover:bg-gray-100"
          >
            <SkipBack className="w-4 h-4" style={{ color: '#555' }} />
          </button>
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className="w-8 h-8 rounded-lg flex items-center justify-center transition-colors"
            style={{ backgroundColor: '#2563eb' }}
          >
            {isPlaying ? (
              <Pause className="w-4 h-4 text-white" />
            ) : (
              <Play className="w-4 h-4 text-white" />
            )}
          </button>
          <button
            onClick={() => setTimelinePosition(maxSteps)}
            className="w-8 h-8 rounded-lg flex items-center justify-center transition-colors hover:bg-gray-100"
          >
            <SkipForward className="w-4 h-4" style={{ color: '#555' }} />
          </button>
        </div>

        {/* Slider */}
        <div className="flex-1">
          <div className="flex items-center justify-between mb-1">
            <span className="text-xs" style={{ color: '#999' }}>0h</span>
            <span className="text-xs font-bold" style={{ color: '#2563eb' }}>{currentHour}h</span>
            <span className="text-xs" style={{ color: '#999' }}>{duration}h</span>
          </div>
          <input
            type="range"
            min={0}
            max={maxSteps}
            value={timelinePosition}
            onChange={(e) => setTimelinePosition(Number(e.target.value))}
            className="w-full h-2 rounded-full appearance-none cursor-pointer"
            style={{
              background: `linear-gradient(to right, #2563eb 0%, #2563eb ${(timelinePosition / maxSteps) * 100}%, #e0e0e0 ${(timelinePosition / maxSteps) * 100}%, #e0e0e0 100%)`,
            }}
          />
        </div>

        {/* Hour Markers */}
        <div className="flex gap-1">
          {Array.from({ length: duration + 1 }, (_, i) => (
            <button
              key={i}
              onClick={() => setTimelinePosition((i / duration) * maxSteps)}
              className="w-6 h-6 rounded text-xs font-medium transition-colors"
              style={{
                backgroundColor: Math.abs(timelinePosition - (i / duration) * maxSteps) < maxSteps / duration / 2 ? '#2563eb' : '#f0f0f0',
                color: Math.abs(timelinePosition - (i / duration) * maxSteps) < maxSteps / duration / 2 ? '#ffffff' : '#888',
              }}
            >
              {i}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
