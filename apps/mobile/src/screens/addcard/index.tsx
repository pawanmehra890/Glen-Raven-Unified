import { useRouter } from 'expo-router';
import AddCardView from './AddCardView';

export default function AddCardController() {
  const router = useRouter();

  const handleBack = () => {
    router.back();
  };

  const handleSaveCard = () => {
    // TODO: Integrate with payment API to tokenize/save card
    router.back();
  };

  return (
    <AddCardView onBack={handleBack} onSaveCard={handleSaveCard} />
  );
}
