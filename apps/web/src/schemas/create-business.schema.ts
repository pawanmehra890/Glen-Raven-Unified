import { z } from 'zod';

const requiredString = (msg = 'This field is required') =>
  z.string().min(1, msg).trim();
const requiredEmail = (msg = 'Valid email is required') =>
  z.string().min(1, msg).email(msg);

/** Step 1: Basic Information */
export const basicInformationSchema = z.object({
  customerId: requiredString('Customer ID is required'),
  organizationName: requiredString('Organization name is required'),
  website: requiredString('Website is required'),
  parentCustomer: requiredString('Parent customer is required'),
  status: requiredString('Status is required'),
  dbDunsNumber: requiredString('DB D-U-N-S number is required'),
  relationshipType: requiredString('Relationship type is required'),
  vertical: requiredString('Vertical is required'),
  partnershipLevel: requiredString('Partnership level is required'),
  partnershipExpirationDate: requiredString(
    'Partnership expiration date is required'
  ),
});

/** Step 2: Other Information */
export const otherInformationSchema = z.object({
  exportCustomer: z.boolean(),
  naftRequired: z.boolean(),
  shippingPreference: z.enum([
    'use-default-shipping-preferences',
    'group-into-as-few-shipment-as-possible',
    'ship-products-as-they-become-available',
  ]),
  preferredDistributionCenter: requiredString(
    'Preferred distribution center is required'
  ),
  salesPerson: requiredString('Sales person is required'),
  insideSalesRepresentative: requiredString(
    'Inside sales representative is required'
  ),
  marketSegment: requiredString('Market segment is required'),
});

/** Step 3: Address Information */
export const addressInformationSchema = z.object({
  useShippingAddress: z.boolean(),
  countryRegion: requiredString('Country/region is required'),
  addressType: z.enum(['commercial', 'residential']),
  telephone: requiredString('Telephone is required'),
  email: requiredEmail('Valid email is required'),
  addressLine1: requiredString('Address line 1 is required'),
  addressLine2: requiredString('Address line 2 is required'),
  city: requiredString('City is required'),
  state: requiredString('State is required'),
  zipCode: requiredString('Zip code is required'),
  sameAsShippingAddress: z.boolean(),
  isTaxExempted: z.boolean(),
  taxExemptionCode: requiredString('Tax exemption code is required'),
  taxCertificate: requiredString('Tax certificate is required'),
  expirationDate: requiredString('Expiration date is required'),
});

/** Step 4: Carrier & Payment Information */
export const carrierAndPaymentInformationSchema = z.object({
  defaultCarrier: requiredString('Default carrier is required'),
  freightTerms: requiredString('Freight terms is required'),
  defaultCarrierService: requiredString('Default carrier service is required'),
  defaultCurrency: requiredString('Default currency is required'),
  cashOnDeliveryCertifiedCheck: z.boolean(),
  cashOnDeliveryPersonalCheck: z.boolean(),
  creditCardPayment: z.boolean(),
  debitCardPayment: z.boolean(),
  electronicCheck: z.boolean(),
  onAccount: z.boolean(),
  nonPfasRequired: z.boolean(),
});

/** Step 5: Contact Information */
export const contactInformationSchema = z.object({
  firstName: requiredString('First name is required'),
  middleName: requiredString('Middle name is required'),
  lastName: requiredString('Last name is required'),
  jobTitle: requiredString('Job title is required'),
  department: requiredString('Department is required'),
  notificationType: requiredString('Notification type is required'),
  emailId: requiredEmail('Valid email ID is required'),
  invoiceEmailId: requiredEmail('Valid invoice email ID is required'),
  mobileNumber: requiredString('Mobile number is required'),
  telephoneNumber: requiredString('Telephone number is required'),
  eveningPhone: requiredString('Evening phone is required'),
  dayFax: requiredString('Day fax is required'),
});

/** Full form schema (all steps) */
export const createBusinessFormSchema = basicInformationSchema
  .merge(otherInformationSchema)
  .merge(addressInformationSchema)
  .merge(carrierAndPaymentInformationSchema)
  .merge(contactInformationSchema);

export type CreateBusinessFormData = z.infer<typeof createBusinessFormSchema>;

/** Field names per step for step-by-step validation */
export const STEP_FIELDS: (keyof CreateBusinessFormData)[][] = [
  Object.keys(basicInformationSchema.shape) as (keyof CreateBusinessFormData)[],
  Object.keys(otherInformationSchema.shape) as (keyof CreateBusinessFormData)[],
  Object.keys(
    addressInformationSchema.shape
  ) as (keyof CreateBusinessFormData)[],
  Object.keys(
    carrierAndPaymentInformationSchema.shape
  ) as (keyof CreateBusinessFormData)[],
  Object.keys(
    contactInformationSchema.shape
  ) as (keyof CreateBusinessFormData)[],
];
