import { useEffect, useState, useCallback } from 'react';
import { useRouter, useLocalSearchParams } from 'expo-router';
import EditProfileView from './EditProfileView';
import type { ProfileDetailsData } from '@/src/screens/profiledetails';

const MOCK_PROFILE: ProfileDetailsData = {
  firstName: 'Alexander',
  lastName: 'Sterling',
  email: 'alex.sterling@enterprise.com',
  phone: '+1 (555) 012-3456',
  country: 'United States',
  city: 'San Francisco',
  state: 'CA',
  zipCode: '94105',
};

export type EditProfileFormState = ProfileDetailsData;

export default function EditProfileController() {
  const router = useRouter();
  const params =
    useLocalSearchParams<Partial<Record<keyof ProfileDetailsData, string>>>();
  const [form, setForm] = useState<EditProfileFormState>({ ...MOCK_PROFILE });

  useEffect(() => {
    const keys: (keyof ProfileDetailsData)[] = [
      'firstName',
      'lastName',
      'email',
      'phone',
      'country',
      'city',
      'state',
      'zipCode',
    ];
    const fromParams: Partial<EditProfileFormState> = {};
    keys.forEach(key => {
      const v = params[key];
      if (v != null && typeof v === 'string') fromParams[key] = v;
    });
    setForm(prev =>
      Object.keys(fromParams).length > 0
        ? { ...prev, ...fromParams }
        : { ...MOCK_PROFILE }
    );
  }, []);

  const updateField = useCallback(
    <K extends keyof EditProfileFormState>(
      key: K,
      value: EditProfileFormState[K]
    ) => {
      setForm(prev => ({ ...prev, [key]: value }));
    },
    []
  );

  const handleSaveAndExit = useCallback(() => {
    // TODO: Replace with real API call to save profile
    router.back();
  }, [router]);

  return (
    <EditProfileView
      form={form}
      onUpdateField={updateField}
      onSaveAndExit={handleSaveAndExit}
    />
  );
}
