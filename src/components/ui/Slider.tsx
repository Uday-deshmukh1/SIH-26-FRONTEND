import React from 'react'
import { cn } from '@/utils/cn'

interface SliderProps extends React.InputHTMLAttributes<HTMLInputElement> {
  min?: number
  max?: number
  step?: number
  value?: number
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void
  label?: string
  unit?: string
}

const Slider = React.forwardRef<HTMLInputElement, SliderProps>(
  ({ className, min = 0, max = 100, step = 1, value, onChange, label, unit, ...props }, ref) => {
    const percentage = ((value || 0) - min) / (max - min) * 100

    return (
      <div className="space-y-1.5">
        {(label || unit) && (
          <div className="flex items-center justify-between">
            {label && <label className="text-xs font-medium uppercase tracking-wider" style={{ color: '#888' }}>{label}</label>}
            {unit && <span className="text-sm font-semibold text-black">{value}{unit}</span>}
          </div>
        )}
        <div className="relative">
          <input
            ref={ref}
            type="range"
            min={min}
            max={max}
            step={step}
            value={value}
            onChange={onChange}
            className={cn(
              'w-full h-2 rounded-full appearance-none cursor-pointer',
              '[&::-webkit-slider-thumb]:appearance-none',
              '[&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:h-4',
              '[&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-blue-600',
              '[&::-webkit-slider-thumb]:cursor-pointer',
              '[&::-webkit-slider-thumb]:shadow-md',
              '[&::-webkit-slider-thumb]:transition-transform',
              '[&::-webkit-slider-thumb]:hover:scale-110',
              className
            )}
            style={{
              background: `linear-gradient(to right, #2563eb 0%, #2563eb ${percentage}%, #ddd6c6 ${percentage}%, #ddd6c6 100%)`,
            }}
            {...props}
          />
        </div>
      </div>
    )
  }
)
Slider.displayName = 'Slider'

export { Slider }
