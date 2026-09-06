import { useSimulationStore } from '@/store/simulationStore'
import { motion } from 'framer-motion'
import { Check, Loader } from 'lucide-react'

const STEPS = [
  { status: 'preparing', label: 'Preparing terrain data...' },
  { status: 'analyzing', label: 'Analyzing slope gradients...' },
  { status: 'calculating', label: 'Calculating flow direction...' },
  { status: 'calculating', label: 'Calculating runoff volume...' },
  { status: 'simulating', label: 'Simulating water accumulation...' },
  { status: 'risk', label: 'Computing risk zones...' },
  { status: 'rendering', label: 'Preparing visualization...' },
]

export default function SimulationProgress() {
  const { simulationStatus } = useSimulationStore()

  if (simulationStatus.status === 'idle' || simulationStatus.status === 'complete') return null

  const currentStepIndex = STEPS.findIndex((s) => s.status === simulationStatus.status)

  return (
    <div className="fixed inset-0 z-[2000] flex items-center justify-center" style={{ backgroundColor: 'rgba(0,0,0,0.4)' }}>
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 10 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
        className="p-8 max-w-sm w-full shadow-2xl"
        style={{ backgroundColor: '#ffffff', border: '1px solid #ddd6c6', borderRadius: '1rem' }}
      >
        <div className="text-center mb-6">
          <div
            className="w-16 h-16 rounded-full mx-auto mb-4 flex items-center justify-center"
            style={{ backgroundColor: '#f0f9ff' }}
          >
            <div className="animate-spin w-8 h-8 border-3 border-blue-600 border-t-transparent rounded-full" />
          </div>
          <h2 className="text-lg font-bold text-black">Simulation in Progress</h2>
          <p className="text-sm mt-1" style={{ color: '#888' }}>{simulationStatus.message}</p>
        </div>

        <div className="space-y-2">
          {STEPS.map((step, index) => (
            <div key={index} className="flex items-center gap-3">
              {index < currentStepIndex ? (
                <div className="w-5 h-5 rounded-full flex items-center justify-center" style={{ backgroundColor: '#dcfce7' }}>
                  <Check className="w-3 h-3" style={{ color: '#16a34a' }} />
                </div>
              ) : index === currentStepIndex ? (
                <Loader className="w-5 h-5 animate-spin" style={{ color: '#2563eb' }} />
              ) : (
                <div className="w-5 h-5 rounded-full" style={{ backgroundColor: '#f0f0f0' }} />
              )}
              <span
                className="text-sm"
                style={{
                  color: index <= currentStepIndex ? '#000' : '#bbb',
                  fontWeight: index <= currentStepIndex ? '600' : '400',
                }}
              >
                {step.label}
              </span>
            </div>
          ))}
        </div>

        <div className="mt-6">
          <div className="w-full rounded-full h-2" style={{ backgroundColor: '#f0f0f0' }}>
            <motion.div
              className="h-2 rounded-full"
              style={{ backgroundColor: '#2563eb' }}
              initial={{ width: 0 }}
              animate={{ width: `${simulationStatus.progress}%` }}
              transition={{ duration: 0.3 }}
            />
          </div>
          <p className="text-xs text-right mt-1" style={{ color: '#999' }}>
            {simulationStatus.progress}%
          </p>
        </div>
      </motion.div>
    </div>
  )
}
