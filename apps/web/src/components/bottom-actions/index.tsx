import { Button } from '@/components/ui/button';

interface BottomActionsProps {
  onBack: () => void;
  onNext: () => void;
  onSubmit: () => void;
  isFirstStep: boolean;
  isLastStep: boolean;
}

const BottomActions = ({
  onBack,
  onNext,
  onSubmit,
  isFirstStep,
  isLastStep,
}: BottomActionsProps) => {
  return (
    <>
      <Button variant={'outline'} onClick={onBack} disabled={isFirstStep}>
        Back
      </Button>
      {isLastStep ? (
        <Button variant={'tertiary'} onClick={onSubmit}>
          Submit
        </Button>
      ) : (
        <Button variant={'tertiary'} onClick={onNext}>
          Next
        </Button>
      )}
    </>
  );
};

export default BottomActions;
