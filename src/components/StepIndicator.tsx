import { Fragment } from 'react';
import { STEPS } from '../constants';

interface StepIndicatorProps {
  currentStep: 1 | 2 | 3;
}

export function StepIndicator({ currentStep }: StepIndicatorProps) {
  return (
    <div className="flex items-center justify-center gap-2 pt-2 text-xs font-medium text-gray-500 dark:text-gray-400">
      {STEPS.map(({ step, label }, index) => {
        const isActive = currentStep === step;
        return (
          <Fragment key={step}>
            {index > 0 && <span className="text-gray-400 dark:text-gray-600">→</span>}
            <span
              className={`px-2.5 py-1 rounded-md transition-all ${
                isActive
                  ? 'bg-green-100 dark:bg-green-500/20 text-green-800 dark:text-green-400 border border-green-300 dark:border-green-500/40 font-semibold shadow-xs'
                  : 'bg-gray-200/60 dark:bg-gray-900/60 text-gray-500'
              }`}
            >
              {label}
            </span>
          </Fragment>
        );
      })}
    </div>
  );
}
