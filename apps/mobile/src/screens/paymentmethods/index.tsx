import { useRouter } from 'expo-router';
import PaymentMethodsView from './PaymentMethodsView';

export default function PaymentMethodsController() {
  const router = useRouter();

  const handleBack = () => {
    router.replace('/profile');
  };

  const handleAddNewCard = () => {
    router.push('/addcard');
  };

  return (
    <PaymentMethodsView
      onBack={handleBack}
      onAddNewCard={handleAddNewCard}
    />
  );
}
