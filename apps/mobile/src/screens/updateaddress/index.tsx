import { useRouter, useLocalSearchParams } from 'expo-router';
import { Logger } from '@glen-raven/shared';
import { useEffect, useState, useCallback } from 'react';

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
  const params = useLocalSearchParams<{
    addressId?: string;
    addressData?: string;
  }>();
  const [address, setAddress] = useState<UpdateAddressData | null>(null);

  useEffect(() => {
    // Load address data from params if provided (edit mode)
    if (params.addressData) {
      try {
        const parsedAddress = JSON.parse(params.addressData);
        setAddress({
          companyName: parsedAddress.companyName || '',
          firstName: parsedAddress.firstName || '',
          lastName: parsedAddress.lastName || '',
          phoneNo: parsedAddress.phoneNo || '',
          emailAddress: parsedAddress.emailAddress || '',
          countryRegion: parsedAddress.countryRegion || '',
          streetAddress: parsedAddress.streetAddress || '',
          addressLine1: parsedAddress.addressLine1 || '',
          city: parsedAddress.city || '',
          state: parsedAddress.state || '',
          zipPostalCode: parsedAddress.zipPostalCode || '',
        });
      } catch (e) {
        Logger.error('UpdateAddress', 'Failed to parse address data', e);
      }
    }
    // If no addressData, keep address as null (add mode - empty form)
  }, [params.addressData]);

  const handleBack = () => router.back();

  const handleSubmit = useCallback(
    (values: UpdateAddressData) => {
      Logger.info('UpdateAddress', 'Submit pressed', values);
      // TODO: In a real app, you would:
      // 1. Send the data to your backend API
      // 2. Use state management (Context, Redux, Zustand) to update parent
      // 3. Or use AsyncStorage for persistence
      // For now, just navigate back
      router.back();
    },
    [router]
  );

  const isAddMode = !params.addressData;

  return (
    <UpdateAddressView
      address={address}
      onChange={setAddress}
      onBack={handleBack}
      onSubmit={handleSubmit}
      isAddMode={isAddMode}
    />
  );
}
