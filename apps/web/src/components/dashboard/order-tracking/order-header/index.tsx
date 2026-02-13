import { cn } from '@/lib/utils';
import OrderUserInfo from '../order-user-Info';
import { type DropdownOption } from '@/components/ui/DropdownMenu';
import { type CustomerTag } from '../order-user-Info';
import { type OrderInfoData } from '../order-info';
import OrderInfo from '../order-info';

export type OrderStatus =
  | 'draft'
  | 'confirmed'
  | 'pending'
  | 'shipped'
  | 'delivered'
  | 'cancelled';

export type OrderHeaderProps = {
  // Left Side – Customer Info (passed to OrderHeaderLeft)
  customerName: string;
  customerTags?: CustomerTag[];
  poNumber?: string;
  paymentTerms?: string;
  contactDetails?: DropdownOption[];
  customerNotes?: DropdownOption[];
  changeContact?: DropdownOption[];
  onChangeContact?: (option: DropdownOption) => void;
  onContactDetailsClick?: (option: DropdownOption) => void;
  onCustomerNotesClick?: (option: DropdownOption) => void;
  onAddCustomerNote?: (label: string) => void;

  // Right Side – Order Info (passed to OrderInfo)
  orderNumber: string;
  orderStatus: OrderStatus;
  orderDate: Date | string;
  orderNotes?: DropdownOption[];
  onOrderNotesClick?: (option: DropdownOption) => void;

  /** Width of dropdown panels in px (e.g. 332) */
  dropdownContentWidth?: number;
  className?: string;
};

const OrderHeader: React.FC<OrderHeaderProps> = ({
  customerName,
  customerTags = [],
  poNumber,
  paymentTerms,
  contactDetails,
  customerNotes,
  changeContact,
  onChangeContact,
  onContactDetailsClick,
  onCustomerNotesClick,
  onAddCustomerNote,
  orderNumber,
  orderStatus,
  orderDate,
  orderNotes,
  onOrderNotesClick,
  dropdownContentWidth: _dropdownContentWidth,
  className,
}) => {
  const orderInfoData: OrderInfoData = {
    orderNumber,
    orderStatus,
    orderDate,
    orderNotes,
  };

  return (
    <div
      className={cn(
        'w-full border-b border-[#A4A4A429] px-6 py-4 bg-splashbg  py-[18px] px-[24px]',
        className
      )}
    >
      <div className="flex items-start justify-between gap-6">
        <OrderUserInfo
          customerName={customerName}
          customerTags={customerTags}
          poNumber={poNumber}
          paymentTerms={paymentTerms}
          contactDetails={contactDetails}
          customerNotes={customerNotes}
          changeContact={changeContact}
          onChangeContact={onChangeContact}
          onContactDetailsClick={onContactDetailsClick}
          onCustomerNotesClick={onCustomerNotesClick}
          onAddCustomerNote={onAddCustomerNote}
        />
        <OrderInfo data={orderInfoData} onOrderNotesClick={onOrderNotesClick} />
      </div>
    </div>
  );
};

export default OrderHeader;
