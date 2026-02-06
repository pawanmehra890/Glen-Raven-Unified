import { useRouter } from 'expo-router';
import CustomerCareView from './CustomerCareView';

export default function CustomerCareController() {
  const router = useRouter();

  const handleBack = () => {
    router.replace('/profile');
  };

  return (
    <CustomerCareView
      onBack={handleBack}
    />
  );
}
