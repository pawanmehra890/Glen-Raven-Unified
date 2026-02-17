import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  createBusinessFormSchema,
  STEP_FIELDS,
  type CreateBusinessFormData,
} from '@/schemas/create-business.schema';

/** Default values for the Create Business form (all fields mandatory) */
export const getCreateBusinessDefaultValues = (): CreateBusinessFormData => {
  return {
    customerId: '',
    organizationName: '',
    website: '',
    parentCustomer: '',
    status: '',
    dbDunsNumber: '',
    relationshipType: '',
    vertical: '',
    partnershipLevel: '',
    partnershipExpirationDate: '',
    exportCustomer: false,
    naftRequired: false,
    shippingPreference: 'use-default-shipping-preferences',
    preferredDistributionCenter: '',
    salesPerson: '',
    insideSalesRepresentative: '',
    marketSegment: '',
    useShippingAddress: false,
    countryRegion: '',
    addressType: 'commercial',
    telephone: '',
    email: '',
    addressLine1: '',
    addressLine2: '',
    city: '',
    state: '',
    zipCode: '',
    sameAsShippingAddress: false,
    isTaxExempted: false,
    taxExemptionCode: '',
    taxCertificate: '',
    expirationDate: '',
    defaultCarrier: '',
    freightTerms: '',
    defaultCarrierService: '',
    defaultCurrency: '',
    cashOnDeliveryCertifiedCheck: false,
    cashOnDeliveryPersonalCheck: false,
    creditCardPayment: false,
    debitCardPayment: false,
    electronicCheck: false,
    onAccount: false,
    nonPfasRequired: false,
    firstName: '',
    middleName: '',
    lastName: '',
    jobTitle: '',
    department: '',
    notificationType: '',
    emailId: '',
    invoiceEmailId: '',
    mobileNumber: '',
    telephoneNumber: '',
    eveningPhone: '',
    dayFax: '',
  };
};

export interface UseCreateBusinessFormOptions {
  onSubmit?: (data: CreateBusinessFormData) => void | Promise<void>;
}

export function useCreateBusinessForm(
  options: UseCreateBusinessFormOptions = {}
) {
  const [currentStep, setCurrentStep] = useState(1);

  const methods = useForm<CreateBusinessFormData>({
    resolver: zodResolver(createBusinessFormSchema),
    defaultValues: getCreateBusinessDefaultValues(),
    mode: 'onTouched',
  });

  const { trigger } = methods;

  const handleNextValidation = async (): Promise<boolean> => {
    const stepFields = STEP_FIELDS[currentStep - 1];
    return trigger(stepFields);
  };

  const handleSubmit = methods.handleSubmit(async data => {
    await options.onSubmit?.(data);
    console.log('Form submitted:', data);
  });

  return {
    methods,
    currentStep,
    setCurrentStep,
    handleNextValidation,
    handleSubmit,
    defaultValues: getCreateBusinessDefaultValues(),
  };
}
