import React from 'react';
import StepItem from '@/components/stepper/step-item';

export interface Step {
  id: string | number;
  title: string;
  description: string;
  status?: 'active' | 'completed' | 'pending';
  content?: React.ReactNode;
}

interface StepperProps {
  steps: Step[];
  currentStep?: number;
}

const Stepper: React.FC<StepperProps> = ({ steps, currentStep }) => {
  return (
    <div className="flex flex-col">
      {steps.map((step, index) => {
        const stepNumber = index + 1;
        const isLast = index === steps.length - 1;

        // Auto-determine status based on currentStep if not explicitly provided
        let status = step.status;
        if (currentStep !== undefined && !status) {
          if (stepNumber < currentStep) {
            status = 'completed';
          } else if (stepNumber === currentStep) {
            status = 'active';
          } else {
            status = 'pending';
          }
        }

        return (
          <StepItem
            key={step.id}
            stepNumber={stepNumber}
            title={step.title}
            description={step.description}
            status={status || 'pending'}
            isLast={isLast}
          />
        );
      })}
    </div>
  );
};

export default Stepper;
