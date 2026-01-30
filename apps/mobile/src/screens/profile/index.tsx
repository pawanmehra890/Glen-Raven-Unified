import { useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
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

  useEffect(() => {
    // TODO: Replace with real API call here
    setProfile({
      firstName: 'Ufran',
      lastName: 'Shaikh',
      email: 'contact@companyname.com',
      phone: '707-123-2343',
    });
  }, []);

  return (
    <ProfileView
      profile={profile}
      onGoToCompanyDetails={() => router.push('/companydetails')}
      onGoToShippingAddresses={() => router.push('/shippingaddresses')}
      onGoToMyList={() => router.push('/mylist')}
      onGoToQuickOrder={() => router.push('/quickorder')}
      onGoToSecurity={() => router.push('/security')}
      onLogout={() => router.replace('/login')}
    />
  );
}
