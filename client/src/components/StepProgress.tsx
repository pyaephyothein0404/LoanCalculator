/**
 * UAB Bank — Step Progress Bar
 * Design: Premium Banking Elegance
 */

import { Check } from 'lucide-react';

const STEPS = [
  { id: 1, label: 'Category' },
  { id: 2, label: 'Loan Type' },
  { id: 3, label: 'Calculator' },
  { id: 4, label: 'Details' },
  { id: 5, label: 'Review' },
  { id: 6, label: 'Confirm' },
];

interface StepProgressProps {
  currentStep: number;
}

export function StepProgress({ currentStep }: StepProgressProps) {
  return (
    <div className="w-full">
      {/* Desktop */}
      <div className="hidden sm:flex items-center w-full">
        {STEPS.map((step, index) => (
          <div key={step.id} className="flex items-center flex-1 last:flex-none">
            <div className="flex flex-col items-center gap-1.5">
              <div
                className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all duration-300"
                style={{
                  backgroundColor:
                    step.id < currentStep
                      ? 'rgba(124, 58, 237, 0.45)'
                      : step.id === currentStep
                      ? 'rgba(124, 58, 237, 0.75)'
                      : 'rgba(124, 58, 237, 0.12)',
                  color:
                  step.id <= currentStep ? '#DCFCE7' : 'rgba(124, 58, 237, 0.45)',
                  boxShadow:
                    step.id === currentStep
                      ? '0 0 0 4px rgba(124, 58, 237, 0.18)'
                      : 'none',
                }}
              >
              {step.id < currentStep ? <Check size={14} /> : step.id}
              </div>
              <span
                className="text-xs font-medium whitespace-nowrap"
                style={{
                  color: step.id <= currentStep ? '#7C3AED' : '#9ca3af',
                  fontFamily: "'Inter', sans-serif",
                  fontWeight: step.id === currentStep ? 600 : 400,
                }}
              >
                {step.label}
              </span>
            </div>
            {index < STEPS.length - 1 && (
              <div
                className="flex-1 h-0.5 mx-2 mb-5 transition-all duration-500"
                style={{
                  backgroundColor:
                    step.id < currentStep ? 'rgba(124, 58, 237, 0.55)' : 'rgba(124, 58, 237, 0.12)',
                }}
              />
            )}
          </div>
        ))}
      </div>

      {/* Mobile */}
      <div className="flex sm:hidden items-center justify-between">
        <div className="flex items-center gap-2">
          <div
            className="w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold"
              style={{ backgroundColor: 'rgba(124, 58, 237, 0.75)', color: '#DCFCE7' }}
          >
            {currentStep}
          </div>
          <div>
              <p className="text-xs font-medium" style={{ color: '#7C3AED', fontFamily: "'Inter', sans-serif" }}>
              Step {currentStep} of {STEPS.length}
            </p>
              <p className="text-sm font-bold" style={{ color: '#7C3AED', fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
              {STEPS[currentStep - 1]?.label}
            </p>
          </div>
        </div>
        <div className="flex gap-1">
          {STEPS.map(step => (
            <div
              key={step.id}
              className="h-1.5 rounded-full transition-all duration-300"
              style={{
                width: step.id === currentStep ? 20 : 8,
                  backgroundColor:
                    step.id <= currentStep ? 'rgba(124, 58, 237, 0.78)' : 'rgba(124, 58, 237, 0.16)',
              }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
