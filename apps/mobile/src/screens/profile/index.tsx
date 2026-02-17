import AsyncStorage from '@react-native-async-storage/async-storage';
import { useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import {
  useAuthStore,
  useMobileLogout,
  STORAGE_KEYS,
} from '@glen-raven/shared';
import ProfileView from './ProfileView';

export type ProfileData = {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
};

const clearLocalSession = async () => {
  await AsyncStorage.removeItem(STORAGE_KEYS.MOBILE_AUTH_RESPONSE);
  useAuthStore.getState().clearAuth();
  useAuthStore.getState().setGuest(false);
};

export default function ProfileController() {
  const router = useRouter();
  const [profile, setProfile] = useState<ProfileData | null>(null);

  const { mutate: logoutUser, isSubmitting: isLoggingOut } = useMobileLogout({
    onSuccess: async () => {
      await clearLocalSession();
      router.replace('/login');
    },
    onError: error => {
      console.error('Mobile logout failed:', error);
      // Clear local session even on API error so user can re-login
      clearLocalSession().then(() => router.replace('/login'));
    },
  });

  const handleLogout = async () => {
    try {
      const raw = await AsyncStorage.getItem(STORAGE_KEYS.MOBILE_AUTH_RESPONSE);
      const authResponse = raw
        ? (JSON.parse(raw) as { WCTrustedToken?: string })
        : null;
      const WCTrustedToken = authResponse?.WCTrustedToken ?? '';
      const isGuest = useAuthStore.getState().isGuest;

      logoutUser({ WCTrustedToken, isGuest });
    } catch (err) {
      console.error('Failed to prepare logout:', err);
      await clearLocalSession();
      router.replace('/login');
    }
  };

  useEffect(() => {
    // TODO: Replace with real API call here
    setProfile({
      firstName: 'Alexander',
      lastName: 'Sterling',
      email: 'alex.sterling@enterprise.com',
      phone: '+1 (555) 012-3456',
    });
  }, []);

  return (
    <ProfileView
      profile={profile}
      onGoToAppPreference={() => router.push('/apppreference')}
      onGoToDownloadCatalog={() => router.push('/forgotpassword')}
      onGoToCompanyDetails={() => router.push('/companydetails')}
      onGoToShippingAddresses={() => router.push('/shippingaddresses')}
      onGoToMyList={() => router.push('/mylist')}
      onGoToQuickOrder={() => router.push('/quickorder')}
      onGoToOrders={() => router.push('/orders')}
      onGoToSecurity={() => router.push('/security')}
      onGoToCustomerCare={() => router.push('/customercare')}
      onGoToTermsAndConditions={() => router.push('/termsandconditions')}
      onGoToPolicies={() => router.push('/policies')}
      onGoToChatWithUs={() => router.push('/chatwithus')}
      onGoToPaymentMethods={() => router.push('/paymentmethods')}
      onGoToProfileDetails={() => router.push('/profiledetails')}
      onLogout={handleLogout}
      isLoggingOut={isLoggingOut}
    />
  );
}
