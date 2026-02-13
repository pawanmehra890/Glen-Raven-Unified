import type { SelectOption } from '@/components/input/select';

/** Basic Information */
export const parentCustomerOptions: SelectOption[] = [
  { value: '', label: 'None' },
  { value: 'parent-1', label: 'Acme Corp' },
  { value: 'parent-2', label: 'Global Tech Inc' },
  { value: 'parent-3', label: 'Summit Industries' },
];

export const statusOptions: SelectOption[] = [
  { value: 'active', label: 'Active' },
  { value: 'inactive', label: 'Inactive' },
  { value: 'pending', label: 'Pending' },
  { value: 'suspended', label: 'Suspended' },
];

export const dbDunsNumberOptions: SelectOption[] = [
  { value: 'na', label: 'Not Applicable' },
  { value: 'duns-1', label: '12-345-6789' },
  { value: 'duns-2', label: '98-765-4321' },
  { value: 'pending', label: 'Pending' },
];

export const relationshipTypeOptions: SelectOption[] = [
  { value: 'distributor', label: 'Distributor' },
  { value: 'reseller', label: 'Reseller' },
  { value: 'partner', label: 'Partner' },
  { value: 'customer', label: 'Customer' },
];

export const verticalOptions: SelectOption[] = [
  { value: 'retail', label: 'Retail' },
  { value: 'wholesale', label: 'Wholesale' },
  { value: 'manufacturing', label: 'Manufacturing' },
  { value: 'distribution', label: 'Distribution' },
  { value: 'ecommerce', label: 'E-commerce' },
];

export const partnershipLevelOptions: SelectOption[] = [
  { value: 'bronze', label: 'Bronze' },
  { value: 'silver', label: 'Silver' },
  { value: 'gold', label: 'Gold' },
  { value: 'platinum', label: 'Platinum' },
];

/** Other Information */
export const preferredDistributionCenterOptions: SelectOption[] = [
  { value: 'dc-east', label: 'East Coast DC' },
  { value: 'dc-west', label: 'West Coast DC' },
  { value: 'dc-midwest', label: 'Midwest DC' },
  { value: 'dc-south', label: 'South DC' },
];

export const salesPersonOptions: SelectOption[] = [
  { value: 'sp-1', label: 'John Smith' },
  { value: 'sp-2', label: 'Jane Doe' },
  { value: 'sp-3', label: 'Mike Johnson' },
  { value: 'sp-4', label: 'Sarah Williams' },
];

export const insideSalesRepresentativeOptions: SelectOption[] = [
  { value: 'isr-1', label: 'Alice Brown' },
  { value: 'isr-2', label: 'Bob Davis' },
  { value: 'isr-3', label: 'Carol Miller' },
];

export const marketSegmentOptions: SelectOption[] = [
  { value: 'b2b', label: 'B2B' },
  { value: 'b2c', label: 'B2C' },
  { value: 'enterprise', label: 'Enterprise' },
  { value: 'smb', label: 'SMB' },
];

/** Address Information */
export const countryRegionOptions: SelectOption[] = [
  { value: 'US', label: 'United States' },
  { value: 'CA', label: 'Canada' },
  { value: 'MX', label: 'Mexico' },
  { value: 'UK', label: 'United Kingdom' },
  { value: 'DE', label: 'Germany' },
  { value: 'FR', label: 'France' },
];

export const stateOptions: SelectOption[] = [
  { value: 'AL', label: 'Alabama' },
  { value: 'AK', label: 'Alaska' },
  { value: 'AZ', label: 'Arizona' },
  { value: 'AR', label: 'Arkansas' },
  { value: 'CA', label: 'California' },
  { value: 'CO', label: 'Colorado' },
  { value: 'CT', label: 'Connecticut' },
  { value: 'DE', label: 'Delaware' },
  { value: 'FL', label: 'Florida' },
  { value: 'GA', label: 'Georgia' },
  { value: 'IL', label: 'Illinois' },
  { value: 'IN', label: 'Indiana' },
  { value: 'IA', label: 'Iowa' },
  { value: 'KS', label: 'Kansas' },
  { value: 'KY', label: 'Kentucky' },
  { value: 'LA', label: 'Louisiana' },
  { value: 'MD', label: 'Maryland' },
  { value: 'MA', label: 'Massachusetts' },
  { value: 'MI', label: 'Michigan' },
  { value: 'MN', label: 'Minnesota' },
  { value: 'MO', label: 'Missouri' },
  { value: 'NC', label: 'North Carolina' },
  { value: 'OH', label: 'Ohio' },
  { value: 'OK', label: 'Oklahoma' },
  { value: 'PA', label: 'Pennsylvania' },
  { value: 'SC', label: 'South Carolina' },
  { value: 'TN', label: 'Tennessee' },
  { value: 'TX', label: 'Texas' },
  { value: 'VA', label: 'Virginia' },
  { value: 'WA', label: 'Washington' },
  { value: 'WI', label: 'Wisconsin' },
];

/** Carrier & Payment Information */
export const defaultCarrierOptions: SelectOption[] = [
  { value: 'ups', label: 'UPS' },
  { value: 'fedex', label: 'FedEx' },
  { value: 'usps', label: 'USPS' },
  { value: 'dhl', label: 'DHL' },
  { value: 'ontrac', label: 'OnTrac' },
];

export const freightTermsOptions: SelectOption[] = [
  { value: 'prepaid', label: 'Prepaid' },
  { value: 'collect', label: 'Collect' },
  { value: 'third-party', label: 'Third Party' },
  { value: 'fob-origin', label: 'FOB Origin' },
  { value: 'fob-destination', label: 'FOB Destination' },
];

export const defaultCarrierServiceOptions: SelectOption[] = [
  { value: 'ground', label: 'Ground' },
  { value: 'express', label: 'Express' },
  { value: 'overnight', label: 'Overnight' },
  { value: '2day', label: '2 Day' },
  { value: 'international', label: 'International' },
];

export const carrierOptions: SelectOption[] = [
  { value: 'ups', label: 'UPS' },
  { value: 'fedex', label: 'FedEx' },
  { value: 'usps', label: 'USPS' },
  { value: 'dhl', label: 'DHL' },
];

export const carrierAmountOptions: SelectOption[] = [
  { value: 'account', label: 'Account' },
  { value: 'credit', label: 'Credit' },
  { value: 'prepaid', label: 'Prepaid' },
];

export const defaultCurrencyOptions: SelectOption[] = [
  { value: 'USD', label: 'USD' },
  { value: 'EUR', label: 'EUR' },
  { value: 'GBP', label: 'GBP' },
  { value: 'CAD', label: 'CAD' },
];

/** Contact Information */
export const notificationTypeOptions: SelectOption[] = [
  { value: 'email', label: 'Email' },
  { value: 'sms', label: 'SMS' },
  { value: 'both', label: 'Email & SMS' },
  { value: 'none', label: 'None' },
];
