import { useRouter } from 'expo-router';
import PoliciesView from './PoliciesView';

export default function PoliciesController() {
  const router = useRouter();

  const handleBack = () => {
    router.replace('/profile');
  };

  return <PoliciesView onBack={handleBack} />;
}
