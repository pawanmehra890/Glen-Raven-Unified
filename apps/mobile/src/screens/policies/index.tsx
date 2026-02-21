import { useEffect } from 'react';
import { Alert } from 'react-native';
import { useRouter } from 'expo-router';

import PoliciesView from './PoliciesView';
import { Logger } from '@glen-raven/shared';
import { usePrivacyPolicies } from '@glen-raven/shared/hooks/profile/usePrivacyPolicies';

export default function PoliciesController() {
  const router = useRouter();
  const { data, isLoading, error, refetch } = usePrivacyPolicies();

  const handleBack = () => {
    router.back();
  };

  useEffect(() => {
    if (!error) return;
    Logger.error('Policies', 'Policies API failed', error);
    Alert.alert('Error', error.message || 'Failed to fetch policies');
  }, [error]);

  return (
    <PoliciesView
      onBack={handleBack}
      data={data}
      isLoading={isLoading}
      error={error?.message ?? null}
      onRetry={refetch}
    />
  );
}
