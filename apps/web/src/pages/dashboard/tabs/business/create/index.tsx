import { FormProvider } from 'react-hook-form';
import Stepper, { type Step } from '@/components/stepper';
import StepperBottomActions from '@/components/stepper/bottom-actions';
import RightSideBarWithBottomBarLayout from '@/layouts/right-sidebar-with-bottom-bar';
import BasicInformation from '@/components/business/create/basic-information';
import OtherInformation from '@/components/business/create/other-information';
import AddressInformation from '@/components/business/create/address-information';
import CarrierAndPaymentInformation from '@/components/business/create/carrier-and-payment-information';
import ContactInformation from '@/components/business/create/contact-information';
import { useCreateBusinessForm } from '@/hooks';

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
  const {
    methods,
    currentStep,
    setCurrentStep,
    handleNextValidation,
    handleSubmit,
  } = useCreateBusinessForm({
    onSubmit: async data => {
      // API call or navigation can go here
      console.log('Create business submitted:', data);
    },
  });

  return (
    <FormProvider {...methods}>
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
          <p className="text-zinc-800 text-lg font-semibold">
            {steps[currentStep - 1].title}
          </p>
          {steps[currentStep - 1].content}
        </div>
      </RightSideBarWithBottomBarLayout>
    </FormProvider>
  );
};

export default CreateBusiness;

