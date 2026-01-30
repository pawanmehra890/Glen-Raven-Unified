import { useEffect, useState } from 'react';
import CompanyDetailsView from './CompanyDetailsView';

export type CompanyDetailsData = {
  companyName: string;
  account: string;
  streetAddress: string;
  apartment: string;
  city: string;
  state: string;
  zip: string;
  country: string;
  dayPhone: string;
  eveningPhone: string;
  mobileNumber: string;
  email: string;
};

export default function CompanyDetailsController() {
  const [company, setCompany] = useState<CompanyDetailsData | null>(null);

  useEffect(() => {
    // TODO: Replace with API call 
    setCompany({
      companyName: 'Strait stitch canvas',
      account: '10008272',
      streetAddress: '123 Market street',
      apartment: '',
      city: 'San Francisco',
      state: 'CA',
      zip: '987182',
      country: 'United states',
      dayPhone: '707-123-2343',
      eveningPhone: '',
      mobileNumber: '',
      email: 'contact@companyname.com',
    });
  }, []);

  const handleEdit = () => {
    // TODO: navigate to edit screen later
  };

  return <CompanyDetailsView company={company} onEdit={handleEdit} />;
}
