import AsyncStorage from '@react-native-async-storage/async-storage';
import { useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import ProfileView from './ProfileView';

const MOBILE_AUTH_RESPONSE_KEY = 'MOBILE_AUTH_RESPONSE';

export type ProfileData = {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
};

export default function ProfileController() {
  const router = useRouter();
  const [profile, setProfile] = useState<ProfileData | null>(null);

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
      onLogout={async () => {
        await AsyncStorage.removeItem(MOBILE_AUTH_RESPONSE_KEY);
        router.replace('/login');
      }}
    />
  );
}
