import { clearSession } from '@/src/services/session';
import { useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { useAuthStore, useMobileLogout, Logger } from '@glen-raven/shared';
import ProfileView from './ProfileView';

export type ProfileData = {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
};

export default function ProfileController() {
  const router = useRouter();
  const [profile, setProfile] = useState<ProfileData | null>(null);

  const { mutate: logoutUser, isSubmitting: isLoggingOut } = useMobileLogout({
    onSuccess: async () => {
      await clearSession();
      router.replace('/login');
    },
    onError: error => {
      Logger.error('Profile', 'Mobile logout failed', error);
      clearSession().then(() => router.replace('/login'));
    },
  });

  const handleLogout = async () => {
    try {
      const mobileAuth = useAuthStore.getState().mobileAuthResponse;
      const WCTrustedToken = mobileAuth?.WCTrustedToken ?? '';
      const isGuest = useAuthStore.getState().isGuest;

      logoutUser({ WCTrustedToken, isGuest });
    } catch (err) {
      Logger.error('Profile', 'Failed to prepare logout', err);
      await clearSession();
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
