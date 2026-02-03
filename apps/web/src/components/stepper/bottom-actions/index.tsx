import { Button } from '@/components/ui/button';

interface StepperBottomActionsProps {
  currentStep: number;
  totalSteps: number;
  onStepChange: (step: number) => void;
  onSubmit: () => void;
  onNext?: () => boolean | void; // Optional validation before next
  onBack?: () => void; // Optional callback when going back
}

const StepperBottomActions = ({
  currentStep,
  totalSteps,
  onStepChange,
  onSubmit,
  onNext,
  onBack,
}: StepperBottomActionsProps) => {
  const isFirstStep = currentStep === 1;
  const isLastStep = currentStep === totalSteps;

  const handleNext = () => {
    // If onNext validation exists, check if it returns false
    if (onNext) {
      const canProceed = onNext();
      if (canProceed === false) {
        return; // Don't proceed if validation fails
      }
    }

    if (currentStep < totalSteps) {
      onStepChange(currentStep + 1);
    }
  };

  const handleBack = () => {
    if (onBack) {
      onBack();
    }

    if (currentStep > 1) {
      onStepChange(currentStep - 1);
    }
  };

  return (
    <>
      <Button variant={'outline'} onClick={handleBack} disabled={isFirstStep}>
        Back
      </Button>
      {isLastStep ? (
        <Button variant={'tertiary'} onClick={onSubmit}>
          Submit
        </Button>
      ) : (
        <Button variant={'tertiary'} onClick={handleNext}>
          Next
        </Button>
      )}
    </>
  );
};

export default StepperBottomActions;
