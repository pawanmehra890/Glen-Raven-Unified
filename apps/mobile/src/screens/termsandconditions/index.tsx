import { useRouter } from 'expo-router';
import TermsAndConditionsView from './TermsAndConditionsView';

export default function TermsAndConditionsController() {
  const router = useRouter();

  const handleBack = () => {
    router.replace('/profile');
  };

  return (
    <TermsAndConditionsView
      onBack={handleBack}
    />
  );
}
