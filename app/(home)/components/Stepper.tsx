import { cn } from '@/lib/utils'

interface StepperProps {
  currentStep: 1 | 2
}

export const Stepper = ({ currentStep }: StepperProps) => {
  return (
    <div className="relative flex w-full items-center justify-between mb-6">
      <div className="absolute left-0 top-5 h-[2px] w-full bg-gray-200" />

      <div className="relative z-10 flex w-1/2 flex-col items-center">
        <div
          className={cn(
            'flex h-10 w-10 items-center justify-center rounded-full border-2 font-medium',
            currentStep >= 1
              ? 'border-blue-600 bg-blue-600 text-white'
              : 'border-gray-300 bg-white text-gray-400'
          )}
        >
          1
        </div>
        <span className="mt-2 text-sm font-medium text-gray-900">
          Datos básicos
        </span>
      </div>

      <div className="relative z-10 flex w-1/2 flex-col items-center">
        <div
          className={cn(
            'flex h-10 w-10 items-center justify-center rounded-full border-2 font-medium',
            currentStep === 2
              ? 'border-blue-600 bg-blue-600 text-white'
              : 'border-gray-300 bg-white text-gray-400'
          )}
        >
          2
        </div>
        <span className="mt-2 text-sm font-medium text-gray-900">
          Entrenamiento
        </span>
      </div>
    </div>
  )
}
