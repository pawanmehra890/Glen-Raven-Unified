import { useState } from 'react';
import Stepper, { type Step } from '@/components/stepper';
import StepperBottomActions from '@/components/stepper/bottom-actions';
import RightSideBarWithBottomBarLayout from '@/layouts/right-sidebar-with-bottom-bar';
import OtherInformation from '@/components/business/create/other-information';
import BasicInformation from '@/components/business/create/basic-information';
import AddressInformation from '@/components/business/create/address-information';
import CarrierAndPaymentInformation from '@/components/business/create/carrier-and-payment-information';
import ContactInformation from '@/components/business/create/contact-information';

const steps: Step[] = [
  {
    id: 'basic-info',
    title: 'Basic Information',
    description: 'Add core customer info so everyone sees the same record.',
    content: <BasicInformation />,
  },
  {
    id: 'other-information',
    title: 'Other Information',
    description: 'Lorem Ipsum',
    content: <OtherInformation />,
  },
  {
    id: 'address-info',
    title: 'Address Information',
    description: 'Lorem Ipsum',
    content: <AddressInformation />,
  },
  {
    id: 'carrier-payment',
    title: 'Carrier & Payment Information',
    description: 'Lorem Ipsum',
    content: <CarrierAndPaymentInformation />,
  },
  {
    id: 'contact-info',
    title: 'Contact Information',
    description: 'Lorem Ipsum',
    content: <ContactInformation />,
  },
];

const CreateBusiness = () => {
  const [currentStep, setCurrentStep] = useState<number>(1);

  const handleNextValidation = () => {
    // Add your validation logic here
    console.log('Validating step', currentStep);

    // Return false to prevent navigation, or true/undefined to allow
    // Example: return formIsValid;
    return true;
  };

  const handleSubmit = () => {
    console.log('Form submitted!');
    // Add your submit logic here
  };

  return (
    <RightSideBarWithBottomBarLayout
      rightSidebar={<Stepper steps={steps} currentStep={currentStep} />}
      bottomBar={
        <StepperBottomActions
          currentStep={currentStep}
          totalSteps={steps.length}
          onStepChange={setCurrentStep}
          onSubmit={handleSubmit}
          onNext={handleNextValidation}
        />
      }
    >
      <div className="bg-background p-6 rounded-lg shadow-sm space-y-4">
        {/* title */}
        <p className="text-zinc-800 text-lg font-semibold">
          {steps[currentStep - 1].title}
        </p>

        {/* content */}
        {steps[currentStep - 1].content}
      </div>
    </RightSideBarWithBottomBarLayout>
  );
};

export default CreateBusiness;
