import React from 'react';
import { cn } from '@/lib/utils';

interface StepItemProps {
  stepNumber: number;
  title: string;
  description: string;
  status?: 'active' | 'completed' | 'pending';
  isLast?: boolean;
}

const StepItem: React.FC<StepItemProps> = ({
  stepNumber,
  title,
  description,
  status = 'pending',
  isLast = false,
}) => {
  const isActive = status === 'active';
  const isCompleted = status === 'completed';
  const isPending = status === 'pending';

  return (
    <div className="flex gap-4">
      {/* Step indicator and connector */}
      <div className="flex flex-col items-center gap-0">
        {/* Circle with number and exterior border */}
        {isPending ? (
          <div className="w-10 h-10 flex items-center justify-center shrink-0">
            <div
              className={cn(
                'w-8 h-8 rounded-full border-2 border-border bg-transparent flex items-center justify-center transition-colors'
              )}
            >
              <span className="text-sm font-semibold text-gray">
                {stepNumber}
              </span>
            </div>
          </div>
        ) : (
          <div className="relative w-10 h-10 flex items-center justify-center shrink-0">
            {/* Exterior border - w-8 h-8 to match pending */}
            <div
              className={cn(
                'absolute w-8 h-8 rounded-full border-2',
                isActive && 'border-tertiary',
                isCompleted && 'border-success'
              )}
            />

            {/* Inner filled circle */}
            <div
              className={cn(
                'absolute w-6 h-6 rounded-full flex items-center justify-center transition-colors',
                isActive && 'bg-tertiary',
                isCompleted && 'bg-success'
              )}
            >
              <span
                className={cn(
                  'text-sm font-semibold',
                  isActive && 'text-tertiary-foreground',
                  isCompleted && 'text-success-foreground'
                )}
              >
                {stepNumber}
              </span>
            </div>
          </div>
        )}

        {/* Connector line */}
        {!isLast && (
          <div
            className={cn(
              'w-px h-20 -mt-1 transition-colors',
              isActive && 'bg-tertiary',
              isCompleted && 'bg-success',
              isPending && 'bg-border'
            )}
          />
        )}
      </div>

      {/* Step content */}
      <div className="flex-1 flex flex-col gap-0.5 pt-1">
        <div
          className={cn(
            'text-base font-semibold leading-5 transition-colors',
            isActive && 'text-blue-500',
            isCompleted && 'text-green-600',
            isPending && 'text-zinc-700'
          )}
        >
          {title}
        </div>
        <div className="text-neutral-500 text-[10px] leading-4">
          {description}
        </div>
      </div>
    </div>
  );
};

export default StepItem;
