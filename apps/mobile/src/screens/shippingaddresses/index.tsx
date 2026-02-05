import { useEffect, useState } from 'react';

import ShippingAddressesView from './ShippingAddressesView';

export type ShippingAddress = {
  id: string;
  name: string;
  companyName: string;
  isDefault: boolean;
  addressText: string;
};

export default function ShippingAddressesScreen() {
  const [addresses, setAddresses] = useState<ShippingAddress[]>([]);

  useEffect(() => {
    setAddresses([
      {
        id: 'addr_1',
        name: 'Alex Hartman',
        companyName: 'Innovatech Solutions Inc.',
        isDefault: true,
        addressText:
          '123 Business Rd, Suite 400 Commerce City, CA 90210 United States',
      },
      {
        id: 'addr_2',
        name: 'Ufran Ahmed',
        companyName: 'Strait Stitch Canvas',
        isDefault: false,
        addressText: '456 Market Street San Francisco, CA 94105 United States',
      },
    ]);
  }, []);

  const onAdd = () => {
    console.log('[ShippingAddresses] Add pressed');
  };

  const onEdit = (id: string) => {
    console.log('[ShippingAddresses] Edit pressed:', id);
  };

  const onDelete = (id: string) => {
    setAddresses(prev => prev.filter(a => a.id !== id));
  };

  return (
    <ShippingAddressesView
      addresses={addresses}
      onAdd={onAdd}
      onEdit={onEdit}
      onDelete={onDelete}
    />
  );
}
