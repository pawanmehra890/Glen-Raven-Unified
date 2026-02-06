import { useEffect, useState } from 'react';
import { useRouter } from 'expo-router';
import ProfileDetailsView from './ProfileDetailsView';

export type ProfileDetailsData = {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  country: string;
  city: string;
  state: string;
  zipCode: string;
};

export default function ProfileDetailsController() {
  const router = useRouter();
  const [profile, setProfile] = useState<ProfileDetailsData | null>(null);

  useEffect(() => {
    // TODO: Replace with real API call to fetch user profile details
    setProfile({
      firstName: 'Alexander',
      lastName: 'Sterling',
      email: 'alex.sterling@enterprise.com',
      phone: '+1 (555) 012-3456',
      country: 'United States',
      city: 'San Francisco',
      state: 'CA',
      zipCode: '94105',
    });
  }, []);

  const handleEdit = () => {
    if (!profile) return;
    router.push({
      pathname: '/editprofile',
      params: {
        firstName: profile.firstName,
        lastName: profile.lastName,
        email: profile.email,
        phone: profile.phone,
        country: profile.country,
        city: profile.city,
        state: profile.state,
        zipCode: profile.zipCode,
      },
    });
  };

  return <ProfileDetailsView profile={profile} onEdit={handleEdit} />;
}
