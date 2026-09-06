import React from 'react'
import { cn } from '@/utils/cn'
import type { RiskLevel } from '@/types'

interface BadgeProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'default' | 'secondary' | 'destructive' | 'outline' | RiskLevel
}

function Badge({ className, variant = 'default', ...props }: BadgeProps) {
  const riskVariants: Record<string, string> = {
    low: 'risk-low',
    moderate: 'risk-moderate',
    high: 'risk-high',
    critical: 'risk-critical',
  }

  const baseVariants: Record<string, string> = {
    default: 'bg-blue-50 text-blue-700 border border-blue-200',
    secondary: 'text-black border border-gray-300',
    destructive: 'bg-red-50 text-red-700 border border-red-200',
    outline: 'bg-transparent text-black border border-gray-400',
  }

  return (
    <div
      className={cn(
        'inline-flex items-center rounded-full border px-2 py-0.5 text-[10px] font-semibold transition-colors',
        riskVariants[variant] || baseVariants[variant] || baseVariants.default,
        className
      )}
      style={variant === 'secondary' ? { backgroundColor: '#ebe4d4' } : {}}
      {...props}
    />
  )
}

export { Badge }
