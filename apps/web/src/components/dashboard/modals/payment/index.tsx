import {
  CreditCardIcon,
  LandmarkIcon,
  PlusIcon,
  SettingsIcon,
} from '@/assets/icons';
import Modal from '@/components/dashboard/Modal';
import Select from '@/components/input/select';
import { cn } from '@/lib/utils';
import { useState } from 'react';
import DropshipSuccessModal from '@/components/dashboard/modals/create-order/success/dropship';

interface IPaymentModalProps {
  open: boolean;
  onClose: () => void;
}

type PaymentMethod = 'on-account' | string;

interface CardData {
  id: string;
  cardholderName: string;
  lastFourDigits: string;
  expiryMonth: string;
  expiryYear: string;
}

// Mock card data - will come from API
const mockCards: CardData[] = [
  {
    id: 'card-01',
    cardholderName: 'Amanda Morgan',
    lastFourDigits: '1579',
    expiryMonth: '12',
    expiryYear: '22',
  },
  {
    id: 'card-02',
    cardholderName: 'John Doe',
    lastFourDigits: '8432',
    expiryMonth: '08',
    expiryYear: '25',
  },
];

// PaymentCard Component
interface PaymentCardProps {
  card: CardData;
  isSelected: boolean;
  onSelect: () => void;
}

const PaymentCard: React.FC<PaymentCardProps> = ({
  card,
  isSelected,
  onSelect,
}) => {
  return (
    <button
      type="button"
      onClick={onSelect}
      className={cn(
        'flex flex-col gap-3 p-4 bg-white rounded-xl w-full text-left transition-all cursor-pointer border hover:border-tertiary',
        isSelected ? 'border-tertiary' : 'border-gray-200'
      )}
    >
      <div className="flex justify-between items-center gap-3 w-full">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 shrink-0 rounded-full bg-tertiary text-white flex justify-center items-center">
            <CreditCardIcon />
          </div>
          <span className="text-gray-600 text-base font-medium">
            {card.cardholderName}'s Card
          </span>
        </div>
        <div className="flex justify-center items-center p-2 shrink-0">
          <div
            className={cn(
              'w-5 h-5 rounded-full border flex justify-center items-center',
              isSelected ? 'border-tertiary' : 'border-gray-300'
            )}
          >
            {isSelected && <div className="w-3 h-3 rounded-full bg-tertiary" />}
          </div>
        </div>
      </div>

      {/* Card preview - grid for 2D layout */}
      <div className="grid grid-cols-[1fr_auto] grid-rows-[auto_auto_auto] gap-x-4 gap-y-3 w-full min-h-40 p-4 bg-blue-50 rounded-xl">
        <div className="flex items-center justify-start">
          <div className="w-7 h-7 bg-red-600 rounded-full shrink-0" />
          <div className="w-7 h-7 bg-orange-500 rounded-full shrink-0 -ml-3" />
        </div>
        <div className="w-11 h-11 rounded-full bg-indigo-100 flex justify-center items-center shrink-0 justify-self-end">
          <SettingsIcon />
        </div>
        <div className="col-span-2 flex items-center gap-2">
          <span className="text-gray-600 text-xs font-semibold tracking-[7.07px]">
            **** **** ****
          </span>
          <span className="text-gray-600 text-xs font-semibold leading-4 tracking-widest">
            {card.lastFourDigits}
          </span>
        </div>
        <div className="col-span-2 flex justify-between items-center">
          <span className="text-gray-600 text-[10px] font-semibold uppercase leading-3 tracking-wider">
            {card.cardholderName}
          </span>
          <span className="text-gray-600 text-[10px] font-semibold uppercase leading-3 tracking-wider">
            {card.expiryMonth}/{card.expiryYear}
          </span>
        </div>
      </div>
    </button>
  );
};

const PaymentModal: React.FC<IPaymentModalProps> = ({ open, onClose }) => {
  const [selectedPayment, setSelectedPayment] =
    useState<PaymentMethod>('on-account');
  const [cards] = useState<CardData[]>(mockCards);
  const [openSuccessModal, setOpenSuccessModal] = useState(false);

  const handleClose = () => {
    onClose();
  };

  const handleCancel = () => {
    onClose();
    console.log('Cancelling payment');
  };

  const handleConfirm = () => {
    console.log('Confirming payment with:', selectedPayment);
    setOpenSuccessModal(true);
  };

  const handleSuccessClose = () => {
    setOpenSuccessModal(false);
    onClose();
  };

  return (
    <>
      <Modal
        open={open}
        onClose={handleClose}
        onCancel={handleCancel}
        title={'Payment & Checkout'}
        showFooter
        confirmText="Confirm"
        cancelText="Back"
        onConfirm={handleConfirm}
      >
        <div className="flex flex-col gap-4 w-full">
          <p className="text-gray-700 text-sm font-bold">
            Select Billing Method
          </p>

          {/* On Account option */}
          <button
            type="button"
            onClick={() => setSelectedPayment('on-account')}
            className={cn(
              'flex justify-between items-center gap-3 p-4 bg-white rounded-xl w-full text-left transition-all cursor-pointer border hover:border-tertiary',
              selectedPayment === 'on-account'
                ? 'border-tertiary'
                : 'border-gray-200'
            )}
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 shrink-0 rounded-full bg-tertiary text-white flex justify-center items-center">
                <LandmarkIcon />
              </div>
              <div className="flex flex-col gap-1">
                <span className="text-green-600 text-xs font-semibold">
                  Approved
                </span>
                <span className="text-gray-600 text-base font-medium">
                  On Account
                </span>
              </div>
            </div>
            <div className="flex justify-center items-center p-2 shrink-0">
              <div
                className={cn(
                  'w-5 h-5 rounded-full border flex justify-center items-center',
                  selectedPayment === 'on-account'
                    ? 'border-tertiary'
                    : 'border-gray-300'
                )}
              >
                {selectedPayment === 'on-account' && (
                  <div className="w-3 h-3 rounded-full bg-tertiary" />
                )}
              </div>
            </div>
          </button>

          {/* Payment Terms */}
          <div className="flex flex-col gap-1 w-full">
            <label className="flex items-center text-gray-700 text-sm font-semibold leading-5">
              Payment Terms
            </label>
            <Select
              options={[{ value: 'net30', label: 'Net 30' }]}
              className="h-12"
            />
          </div>

          {/* Payment Cards from API */}
          {cards.map(card => (
            <PaymentCard
              key={card.id}
              card={card}
              isSelected={selectedPayment === card.id}
              onSelect={() => setSelectedPayment(card.id)}
            />
          ))}

          <button className="flex items-center justify-end gap-1.5 cursor-pointer hover:opacity-80 transition-opacity">
            <PlusIcon className="w-4 h-4 text-tertiary mb-1" />
            <span className="text-tertiary text-base font-bold leading-5">
              Add New Card
            </span>
          </button>
        </div>
      </Modal>
      
      <DropshipSuccessModal 
        open={openSuccessModal} 
        onClose={handleSuccessClose} 
      />
    </>
  );
};

export default PaymentModal;
