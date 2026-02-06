import { useState } from 'react';
import { useRouter } from 'expo-router';
import PaymentMethodsView from './PaymentMethodsView';
import AddCardView from '../addcard/AddCardView';
import { PaymentCard } from './PaymentMethodsView';

const MOCK_CARDS: PaymentCard[] = [
  {
    id: '1',
    brand: 'visa',
    cardNumber: '4242424242424242',
    cardholderName: 'John Doe',
    last4: '4242',
    expires: '12/26',
    isDefault: true,
  },
  {
    id: '2',
    brand: 'mastercard',
    cardNumber: '5555555555554444',
    cardholderName: 'Jane Smith',
    last4: '4444',
    expires: '05/25',
    isDefault: false,
  },
];

export default function PaymentMethodsController() {
  const router = useRouter();
  const [editingCard, setEditingCard] = useState<PaymentCard | null>(null);
  const [cards, setCards] = useState<PaymentCard[]>(MOCK_CARDS);

  const handleBack = () => {
    if (editingCard) {
      setEditingCard(null);
      return;
    }
    router.replace('/profile');
  };

  const handleAddNewCard = () => {
    router.push('/addcard');
  };

  const handleEditCard = (card: PaymentCard) => {
    setEditingCard(card);
  };

  const handleRemoveCard = (card: PaymentCard) => {
    setCards(prev => prev.filter(c => c.id !== card.id));
  };

  const handleSaveEditedCard = (cardData: {
    cardNumber: string;
    expiry: string;
    cvv: string;
    cardholderName: string;
    saveForFuture: boolean;
  }) => {
    if (!editingCard) return;

    // Update the card with new data
    setCards(prev =>
      prev.map(c =>
        c.id === editingCard.id
          ? {
              ...c,
              cardNumber: cardData.cardNumber,
              cardholderName: cardData.cardholderName,
              last4: cardData.cardNumber.slice(-4),
              expires: cardData.expiry,
              isDefault: c.isDefault,
            }
          : c
      )
    );
    setEditingCard(null);
  };

  const handleRemoveEditingCard = () => {
    if (!editingCard) return;
    setCards(prev => prev.filter(c => c.id !== editingCard.id));
    setEditingCard(null);
  };

  if (editingCard) {
    return (
      <AddCardView
        mode="edit"
        initialCardData={{
          cardNumber: editingCard.cardNumber,
          expiry: editingCard.expires,
          cvv: '***',
          cardholderName: editingCard.cardholderName,
          saveForFuture: true,
        }}
        onBack={handleBack}
        onSaveCard={handleSaveEditedCard}
        onRemoveCard={handleRemoveEditingCard}
      />
    );
  }

  return (
    <PaymentMethodsView
      cards={cards}
      onBack={handleBack}
      onAddNewCard={handleAddNewCard}
      onEditCard={handleEditCard}
      onRemoveCard={handleRemoveCard}
    />
  );
}
