import { useEffect, useState, useCallback } from 'react';
import { useRouter, useLocalSearchParams } from 'expo-router';
import EditCompanyDetailsView from './EditCompanyDetailsView';

export type EditCompanyDetailsFormState = {
  companyName: string;
  account: string;
  email: string;
  dayPhone: string;
  eveningPhone: string;
  mobileNumber: string;
  country: string;
  city: string;
  state: string;
  zip: string;
};

const MOCK_COMPANY: EditCompanyDetailsFormState = {
  companyName: 'Strait stitch canvas',
  account: '10008272',
  email: 'contact@companyname.com',
  dayPhone: '707-123-2343',
  eveningPhone: '',
  mobileNumber: '',
  country: 'United States',
  city: 'San Francisco',
  state: 'CA',
  zip: '987182',
};

export default function EditCompanyDetailsController() {
  const router = useRouter();
  const params =
    useLocalSearchParams<
      Partial<Record<keyof EditCompanyDetailsFormState, string>>
    >();
  const [form, setForm] = useState<EditCompanyDetailsFormState>({
    ...MOCK_COMPANY,
  });

  useEffect(() => {
    const keys: (keyof EditCompanyDetailsFormState)[] = [
      'companyName',
      'account',
      'email',
      'dayPhone',
      'eveningPhone',
      'mobileNumber',
      'country',
      'city',
      'state',
      'zip',
    ];
    const fromParams: Partial<EditCompanyDetailsFormState> = {};
    keys.forEach(key => {
      const v = params[key];
      if (v != null && typeof v === 'string') fromParams[key] = v;
    });
    setForm(prev =>
      Object.keys(fromParams).length > 0
        ? { ...prev, ...fromParams }
        : { ...MOCK_COMPANY }
    );
  }, []);

  const updateField = useCallback(
    <K extends keyof EditCompanyDetailsFormState>(
      key: K,
      value: EditCompanyDetailsFormState[K]
    ) => {
      setForm(prev => ({ ...prev, [key]: value }));
    },
    []
  );

  const handleSaveAndExit = useCallback(() => {
    // TODO: Replace with real API call to save company details
    router.back();
  }, [router]);

  return (
    <EditCompanyDetailsView
      form={form}
      onUpdateField={updateField}
      onSaveAndExit={handleSaveAndExit}
    />
  );
}
