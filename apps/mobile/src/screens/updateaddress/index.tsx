import { useRouter } from 'expo-router';
import { useEffect, useState } from 'react';

import UpdateAddressView from './UpdateAddressView';

export type UpdateAddressData = {
  companyName: string;
  firstName: string;
  lastName: string;
  phoneNo: string;
  emailAddress: string;
  countryRegion: string;
  streetAddress: string;
  addressLine1: string;
  city: string;
  state: string;
  zipPostalCode: string;
};

export default function UpdateAddressScreen() {
  const router = useRouter();
  const [address, setAddress] = useState<UpdateAddressData | null>(null);

  useEffect(() => {
    // TODO: replace with real API call
    setAddress({
      companyName: 'Strait stitch canvas',
      firstName: 'Brooklyn',
      lastName: 'Simmons',
      phoneNo: '707-123-2343',
      emailAddress: 'contact@companyname.com',
      countryRegion: 'United States',
      streetAddress: '123 Market street',
      addressLine1: '',
      city: 'San Francisco',
      state: 'CA',
      zipPostalCode: '40001',
    });
  }, []);

  const handleBack = () => router.back();

  const handleSubmit = (values: UpdateAddressData) => {
    console.log('[UpdateAddress] Submit pressed', values);
    // TODO: call update address API
  };

  return (
    <UpdateAddressView
      address={address}
      onChange={setAddress}
      onBack={handleBack}
      onSubmit={handleSubmit}
    />
  );
}
