import { useEffect, useState } from 'react';
import { useRouter } from 'expo-router';

import ShippingAddressesView from './ShippingAddressesView';

export type ShippingAddress = {
  id: string;
  name: string;
  companyName: string;
  isDefault: boolean;
  addressText: string;
  // Extended fields from UpdateAddressData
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

export default function ShippingAddressesScreen() {
  const router = useRouter();
  const [addresses, setAddresses] = useState<ShippingAddress[]>([]);

  const initializeAddresses = () => {
    setAddresses([
      {
        id: 'addr_1',
        name: 'Alex Hartman',
        firstName: 'Alex',
        lastName: 'Hartman',
        companyName: 'Innovatech Solutions Inc.',
        isDefault: true,
        addressText:
          '123 Business Rd, Suite 400 Commerce City, CA 90210 United States',
        phoneNo: '555-0123',
        emailAddress: 'alex@innovatech.com',
        countryRegion: 'United States',
        streetAddress: '123 Business Rd',
        addressLine1: 'Suite 400',
        city: 'Commerce City',
        state: 'CA',
        zipPostalCode: '90210',
      },
      {
        id: 'addr_2',
        name: 'Ufran Ahmed',
        firstName: 'Ufran',
        lastName: 'Ahmed',
        companyName: 'Strait Stitch Canvas',
        isDefault: false,
        addressText: '456 Market Street San Francisco, CA 94105 United States',
        phoneNo: '555-0456',
        emailAddress: 'ufran@stratstitch.com',
        countryRegion: 'United States',
        streetAddress: '456 Market Street',
        addressLine1: '',
        city: 'San Francisco',
        state: 'CA',
        zipPostalCode: '94105',
      },
    ]);
  };

  useEffect(() => {
    initializeAddresses();
  }, []);

  const onAdd = () => {
    router.push('/updateaddress');
  };

  const onDelete = (id: string) => {
    setAddresses(prev => prev.filter(a => a.id !== id));
  };

  return (
    <ShippingAddressesView
      addresses={addresses}
      onAdd={onAdd}
      onDelete={onDelete}
    />
  );
}
